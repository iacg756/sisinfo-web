import { toast as sonnerToast } from "sonner"
import { useCallback } from "react";

type ToastProps = {
    title?: string
    description?: string
    variant?: "default" | "destructive"
}

export const useToast = () => {
    const toast = useCallback(({ title, description, variant }: ToastProps) => {
        if (variant === "destructive") {
            sonnerToast.error(title, {
                description,
            })
        } else {
            sonnerToast.success(title, {
                description,
            })
        }
    }, []);

    return { toast }
}