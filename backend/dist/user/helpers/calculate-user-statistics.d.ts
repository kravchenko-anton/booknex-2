import type { UserStatistics } from '../../shared/api-client/index.js';
export interface CalculateUserStatisticsType {
    userHistory: {
        startDate: Date;
        endDate: Date;
        readingTimeMs: number;
        progressDelta: number;
        id: string;
    }[];
    goalMinutes: number;
}
export declare const calculateUserStatistics: ({ userHistory, goalMinutes }: CalculateUserStatisticsType) => Omit<UserStatistics, "goalMinutes">;
