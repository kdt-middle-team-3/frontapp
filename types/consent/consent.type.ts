// 백엔드 app/schema/consent_schema.py 기준

export interface ConsentStatusDTO {
    consentType: string;
    title: string;
    isSensitive: boolean;
    isRequired: boolean;
    version: string;
    agreed: boolean;
}

export interface MyConsentsDTO {
    requiredCompleted: boolean;
    items: ConsentStatusDTO[];
}

export interface ConsentItemRequestDTO {
    consentType: string;
    agreed: boolean;
}
