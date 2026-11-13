import { AuthOutputUser } from './auth-output-user.js';
export interface AuthOutput {
    'accessToken': string;
    'refreshToken': string;
    'type'?: string;
    'user': AuthOutputUser;
}
