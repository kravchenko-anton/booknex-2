import { wrapEbookInLogic } from './helpers/wrapEbookInLogic.js'
import { HttpStatus, Injectable } from '@nestjs/common'
import { getFileUrl } from '../../shared/api-config.js'
import { globalErrors } from '../../shared/errors.js'
import { getServerBookHtml } from '../../shared/helpers/getBookHtml.js'
import { slugify } from '../../shared/helpers/slugify.js'
import { StoredEBookSchema } from '../../shared/validation/ebook/ebook.schema.js'
import { JSDOM } from 'jsdom'
import { z } from 'zod'
import { serverError } from '../../utils/helpers/server-error.js'
import { PrismaService } from '../../utils/services/prisma.service.js'
import type { StoredEBook } from './ebook.dto.js'

@Injectable()
export class EbookService {
	constructor(private readonly prisma: PrismaService) {}
	async storedEbook(slug: string) {
		const book = await this.prisma.book.findUnique({
			where: { slug },
			select: {
				id: true,
				ebook: true
			}
		})
		if (!book) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError)
		}
		const ebook: StoredEBook[] = await fetch(getFileUrl(book.ebook))
			.then(result => result.json())
			.catch(() => null)
		if (!ebook) {
			console.log('error', 'not found ebook' + slug)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError)
		}
		const errors = z.array(StoredEBookSchema).safeParse(ebook)
		if (!errors.success) {
			console.log('error', 'not valid ebook' + slug, errors.error)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}

		return ebook
	}

	async ebookBySlug(slug: string, userId?: string | null) {
		//TODO: сделать получение твоих цытат и сразу проверку на существование + gold цытаты
		const book = await this.prisma.book.findUnique({
			where: { slug },
			select: {
				id: true,
				title: true,
				ebook: true,
				picture: true,
				ownerId: true,
				isPublic: true
			}
		})
		if (!book) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError)
		}
		if (book.ownerId && book.ownerId !== userId) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError)
		}
		const { ownerId: _ownerId, isPublic: _isPublic, ...publicBook } = book

		if (!book.ebook.split('?')[0].toLowerCase().endsWith('.json')) {
			return {
				...publicBook,
				file: '',
				chapters: []
			}
		}

		const ebook = await this.storedEbook(slug)
		const ebookString = ebook
			.map(({ chapters, title }) =>
				chapters
					.map(({ text, name, romanNumber, readingTime, id }) =>
						getServerBookHtml({
							name,
							id,
							sectionId: `${slugify(name + ' ' + title)}_${id}`,
							text,
							readingTime,
							romanNumber
						})
					)
					.join(' ')
			)
			.join(' ')

		const dom = new JSDOM(ebookString)
		const images = dom.window.document.querySelectorAll('img')
		for (const image of images) {
			const sourcePath = image.getAttribute('src')
			if (sourcePath) {
				image.src = getFileUrl(sourcePath)
			} else {
				image.remove()
			}
		}

		const file = dom.window.document.documentElement.outerHTML.toString()

		return {
			...publicBook,
			file: wrapEbookInLogic(file, book.picture, book.title),
			chapters: ebook.map(({ title, chapters }) => ({
				title,
				children: chapters.map(({ name, id }) => ({
					name,
					link: `${slugify(name + ' ' + title)}_${id}`
				}))
			}))
		}
	}
}
