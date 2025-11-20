import { BaseService } from './base.service';
import apiClient from '@/lib/axios/client';
import type { CloudinaryResponse } from '@/types';

class ImagesService extends BaseService {
    constructor() {
        super('/images');
    }

    async upload(file: File, folder?: string): Promise<CloudinaryResponse> {
        const formData = new FormData();
        formData.append('file', file);
        if (folder) {
            formData.append('folder', folder);
        }

        const response = await apiClient.post<CloudinaryResponse>(
            `${this.baseUrl}/upload`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );
        return response.data;
    }
}

export const imagesService = new ImagesService();
