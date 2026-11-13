import { UserStatisticsProgressByCurrentWeekInner } from './user-statistics-progress-by-current-week-inner.js';
export interface UserStatistics {
    'progressByCurrentWeek': Array<UserStatisticsProgressByCurrentWeekInner>;
    'pepTalk': string;
    'goalMinutes': number;
    'userSteak': number;
}
