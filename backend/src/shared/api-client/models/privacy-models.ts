/* tslint:disable */
/* eslint-disable */
export interface PrivacySettingsOutput {
    'trackingEnabled': boolean;
}

export interface UpdateTrackingDto {
    'trackingEnabled': boolean;
}

export interface DeleteAccountDto {
    'authorizationCode'?: string;
}

export interface DeleteAccountOutput {
    'deleted': boolean;
    'appleTokenRevoked': boolean;
}
