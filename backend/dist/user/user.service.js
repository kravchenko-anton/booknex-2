var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { calculateUserStatistics } from './helpers/calculate-user-statistics.js';
import { userCatalogFields, userFinishReadingBookFields, userLibraryFields, userRemoveFromLibraryFields, userStartReadingBookFields, userToggleSaveFields } from './user.fields.js';
import { statisticReduce } from '../utils/services/statisticReduce.service.js';
import { HttpStatus, Injectable } from '@nestjs/common';
import { createRequire } from 'node:module';
import dayjs from 'dayjs';
const require = createRequire(import.meta.url);
dayjs.extend(require('dayjs/plugin/utc'));
import { globalErrors } from '../shared/errors.js';
import { slugSelect } from '../utils/common/return.default.object.js';
import { resolveBookIds } from '../utils/helpers/resolve-book-id.js';
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import { returnUserObject } from './return.user.object.js';
let UserService = class UserService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getUserById(id, selectObject = {}) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {
                ...returnUserObject,
                ...selectObject
            }
        });
        if (!user) {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        }
        return user;
    }
    async syncHistory(dto, userId) {
        if (dto.length === 0)
            return;
        const bookIdMap = await resolveBookIds(this.prisma, dto.map(history => history.bookId));
        const rows = dto.flatMap(history => {
            const bookId = bookIdMap.get(history.bookId);
            if (!bookId || !history.clientSessionId)
                return [];
            return [
                {
                    clientSessionId: history.clientSessionId,
                    readingTimeMs: history.readingTimeMs,
                    endDate: dayjs(history.endDate).utc().toDate(),
                    progressDelta: history.progressDelta,
                    startProgress: history.startProgress,
                    endProgress: history.endProgress,
                    scrollPosition: history.scrollPosition,
                    startDate: dayjs(history.startDate).utc().toDate(),
                    userId,
                    bookId
                }
            ];
        });
        if (rows.length === 0)
            return;
        await this.prisma.$transaction(rows.map(row => this.prisma.readingHistory.upsert({
            where: { clientSessionId: row.clientSessionId },
            create: row,
            update: {
                readingTimeMs: row.readingTimeMs,
                endDate: row.endDate,
                endProgress: row.endProgress,
                progressDelta: row.progressDelta,
                scrollPosition: row.scrollPosition,
                startProgress: row.startProgress
            }
        })));
    }
    async adjustGoal(userId, goal) {
        if (goal % 10 !== 0 || goal < 10 || goal > 180)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        await this.prisma.user.update({
            where: { id: userId },
            data: {
                goalMinutes: goal
            }
        });
    }
    async userStatistics(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                goalMinutes: true
            }
        });
        if (!user)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        const userHistory = await this.prisma.readingHistory.findMany({
            where: { userId },
            select: {
                id: true,
                endDate: true,
                progressDelta: true,
                readingTimeMs: true,
                startDate: true
            }
        });
        const { userSteak, progressByCurrentWeek, pepTalk } = calculateUserStatistics({ userHistory, goalMinutes: user.goalMinutes });
        return {
            userSteak,
            pepTalk,
            progressByCurrentWeek,
            goalMinutes: user.goalMinutes
        };
    }
    async library(userId) {
        const library = await this.prisma.user.findUnique(userLibraryFields(userId));
        if (!library)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        const { readingBooks, finishedBooks, savedBooks } = library;
        return {
            readingBooks: readingBooks
                .map(book => {
                const latestHistory = book.readingHistory[0] ?? null;
                return {
                    ...book,
                    readingHistory: {
                        scrollPosition: latestHistory?.scrollPosition ?? 0,
                        endDate: latestHistory?.endDate,
                        progress: latestHistory?.endProgress ?? 0
                    }
                };
            })
                .sort((a, b) => (b.readingHistory?.endDate?.getTime() ?? 0) -
                (a.readingHistory?.endDate?.getTime() ?? 0)),
            finishedBooks,
            savedBooks
        };
    }
    async catalog(searchTerm, page) {
        const perPage = 20;
        const data = await this.prisma.user.findMany(userCatalogFields({ page, perPage, searchTerm }));
        const userCount = await this.prisma.user.count();
        return {
            data: data.map(({ readingHistory, ...user }) => ({
                ...user,
                statistics: statisticReduce({
                    statistics: readingHistory.map(({ book, ...history }) => ({
                        ...history,
                        pagesCount: book.pagesCount
                    })),
                    initialDate: user.createdAt
                })
            })),
            canLoadMore: page < Math.floor(userCount / perPage),
            totalPages: Math.floor(userCount / perPage)
        };
    }
    async remove(id) {
        const user = await this.getUserById(id);
        await this.prisma.user.delete({
            where: { id: user.id }
        });
    }
    async startReading(userId, slug) {
        await this.checkBookExist(slug, userId);
        const user = await this.getUserById(userId, {
            readingBooks: slugSelect,
            finishedBooks: slugSelect
        });
        const isReadingExist = user.readingBooks.some(book => book.slug === slug);
        if (isReadingExist)
            return;
        await this.prisma.user.update({
            where: { id: user.id },
            data: userStartReadingBookFields(slug)
        });
    }
    async removeFromLibrary(userId, slug) {
        const book = await this.checkBookExist(slug, userId);
        if (book.ownerId === userId) {
            await this.prisma.$transaction([
                this.prisma.readingHistory.deleteMany({ where: { bookId: book.id } }),
                this.prisma.reaction.deleteMany({ where: { bookId: book.id } }),
                this.prisma.impression.deleteMany({ where: { bookId: book.id } }),
                this.prisma.book.delete({ where: { id: book.id } })
            ]);
            return;
        }
        const user = await this.getUserById(userId, {
            readingBooks: slugSelect,
            finishedBooks: slugSelect,
            savedBooks: slugSelect
        });
        await this.prisma.user.update({
            where: { id: user.id },
            data: userRemoveFromLibraryFields(slug)
        });
    }
    async finishReading(userId, slug) {
        await this.checkBookExist(slug, userId);
        const user = await this.getUserById(userId, {
            readingBooks: slugSelect
        });
        const isReadingExist = user.readingBooks.some(book => book.slug === slug);
        if (!isReadingExist)
            return;
        await this.prisma.user.update({
            where: { id: user.id },
            data: userFinishReadingBookFields(slug)
        });
    }
    async toggleSave(userId, slug) {
        await this.checkBookExist(slug, userId);
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                savedBooks: slugSelect
            }
        });
        if (!user)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        const isSavedExist = user.savedBooks.some(book => book.slug === slug);
        await this.prisma.user.update({
            where: { id: user.id },
            data: userToggleSaveFields({
                slug,
                isSavedExist
            })
        });
        return !isSavedExist;
    }
    async checkBookExist(slug, userId) {
        const book = await this.prisma.book.findFirst({
            where: {
                slug,
                OR: [{ isPublic: true }, { ownerId: userId }]
            },
            select: {
                id: true,
                title: true,
                ownerId: true
            }
        });
        if (!book)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        return book;
    }
    async isSaved(userId, slug) {
        await this.checkBookExist(slug, userId);
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                savedBooks: slugSelect
            }
        });
        if (!user)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        return user.savedBooks.some(book => book.slug === slug);
    }
};
UserService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], UserService);
export { UserService };
//# sourceMappingURL=user.service.js.map