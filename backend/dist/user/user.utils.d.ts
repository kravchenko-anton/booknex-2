export declare const days: string[];
export declare const daysOfWeek: readonly ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export declare const dayJsIndex: (day: (typeof daysOfWeek)[number]) => number;
export declare const startOfLocalDay: (date: Date) => Date;
export declare const endOfLocalDay: (date: Date) => Date;
export declare const getWeekBounds: (reference?: Date) => {
    firstDay: Date;
    lastDay: Date;
};
export declare const isThisWeek: (date: Date, reference?: Date) => boolean;
export declare const pepTalks: {
    lessThan: number;
    text: string;
}[];
