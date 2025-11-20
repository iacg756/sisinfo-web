import { useState } from 'react';
import { imagesService } from '@/services/api/images.service';
import type { CloudinaryResponse } from '@/types';

export function useImageUpload() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [data, setData] = useState<CloudinaryResponse | null>(null);

    const upload = async (file: File) => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await imagesService.upload(file);
            setData(result);
            return result;
        } catch (err) {
            setError(err as Error);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return { upload, isLoading, error, data };
}
