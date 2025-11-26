"use client";

import React, { useState, useRef } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useImageUpload } from "@/hooks/useImageUpload";
import { Loader2, Upload, X, ImagePlus } from "lucide-react";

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
    const [selectedFileName, setSelectedFileName] = useState<string>("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setSelectedFileName(file.name);

        try {
            const result = await upload(file, folder);
            const cloudinaryUrl = result.secure_url;
            onChange(cloudinaryUrl);
            setPreviewUrl(cloudinaryUrl);
            setSelectedFileName("");
        } catch (error) {
            console.error("Error uploading image:", error);
            setSelectedFileName("");
        }
    };

    const handleRemove = () => {
        onChange("");
        setPreviewUrl(undefined);
        setSelectedFileName("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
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
                    <div className="space-y-2">
                        <Input
                            ref={fileInputRef}
                            id={id}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={disabled || isLoading}
                            className="hidden"
                        />
                        <div
                            className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 hover:border-muted-foreground/50 transition-colors"
                        >
                            <div className="flex flex-col items-center gap-2 text-center">
                                <div className="rounded-full bg-muted p-3">
                                    <ImagePlus className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium">
                                        {selectedFileName || "Seleccionar imagen"}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        PNG, JPG, JPEG hasta 10MB
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    size="sm"
                                    onClick={handleButtonClick}
                                    disabled={disabled || isLoading}
                                    className="mt-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Subiendo...
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="mr-2 h-4 w-4" />
                                            Elegir archivo
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
