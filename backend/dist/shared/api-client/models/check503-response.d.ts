import { Check503ResponseInfoValue } from './check503-response-info-value.js';
export interface Check503Response {
    'status'?: string;
    'info'?: {
        [key: string]: Check503ResponseInfoValue;
    } | null;
    'error'?: {
        [key: string]: Check503ResponseInfoValue;
    } | null;
    'details'?: {
        [key: string]: Check503ResponseInfoValue;
    };
}
