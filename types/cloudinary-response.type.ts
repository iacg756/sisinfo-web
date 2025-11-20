export interface CloudinaryResponse {
    public_id: string;
    version: number;
    width: number;
    height: number;
    format: string;
    created_at: string;
    resource_type: string;
    tags: any[];
    bytes: number;
    type: string;
    etag: string;
    placeholder: boolean;
    url: string;
    secure_url: string;
    original_filename: string;
    api_key: string;
}
