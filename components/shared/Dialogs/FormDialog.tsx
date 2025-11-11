"use client";

import React from "react";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {Button} from "@/components/ui/button";

interface FormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: React.ReactNode;
    onSubmit: () => void;
    loading: boolean;
    submitText: string;
    loadingText?: string;
    onCancel?: () => void;
    cancelText?: string;
    submitDisabled?: boolean;
}

export function FormDialog({
                               open,
                               onOpenChange,
                               title,
                               children,
                               onSubmit,
                               loading,
                               submitText,
                               loadingText = "Guardando...",
                               onCancel,
                               cancelText = "Cancelar",
                               submitDisabled = false,
                           }: FormDialogProps) {
    const handleCancel = onCancel ? onCancel : () => onOpenChange(false);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    {children}
                </div>
                <DialogFooter>
                    {onCancel && (
                        <Button variant="outline" onClick={handleCancel} disabled={loading}>
                            {cancelText}
                        </Button>
                    )}
                    <Button onClick={onSubmit} disabled={loading || submitDisabled}>
                        {loading ? loadingText : submitText}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
