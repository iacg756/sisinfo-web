export interface ErrorResponse {
    message: string | string[];
    error?: string;
    statusCode: number;
}

export interface ValidationError {
    field: string;
    message: string;
}
