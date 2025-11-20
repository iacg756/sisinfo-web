"use client";

import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useImageUpload } from "@/hooks/useImageUpload";
import { Loader2, Upload, X } from "lucide-react";

interface ImageUploadFieldProps {
    id: string;
    label: string;
    value?: string;
    onChange: (url: string) => void;
    disabled?: boolean;
    folder?: string;
}

export function ImageUploadField({
    id,
    label,
    value,
    onChange,
    disabled,
    folder,
}: ImageUploadFieldProps) {
    const { upload, isLoading } = useImageUpload();
    const [previewUrl, setPreviewUrl] = useState<string | undefined>(value);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            const result = await upload(file, folder);
            const cloudinaryUrl = result.secure_url;
            onChange(cloudinaryUrl);
            setPreviewUrl(cloudinaryUrl);
        } catch (error) {
            console.error("Error uploading image:", error);
        }
    };

    const handleRemove = () => {
        onChange("");
        setPreviewUrl(undefined);
    };

    return (
        <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor={id} className="text-right pt-2">
                {label}
            </Label>
            <div className="col-span-3 space-y-2">
                {previewUrl ? (
                    <div className="relative inline-block">
                        <img
                            src={previewUrl}
                            alt="Preview"
                            className="h-32 w-32 object-cover rounded-md border"
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute -top-2 -right-2 h-6 w-6"
                            onClick={handleRemove}
                            disabled={disabled || isLoading}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Input
                            id={id}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={disabled || isLoading}
                            className="flex-1"
                        />
                        {isLoading && (
                            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                        )}
                    </div>
                )}
                {isLoading && (
                    <p className="text-sm text-muted-foreground">Subiendo imagen...</p>
                )}
            </div>
        </div>
    );
}
