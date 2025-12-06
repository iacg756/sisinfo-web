"use client";

import React, { useState } from "react";
import { FormDialog } from "./FormDialog";
import { Star } from "lucide-react";
import { Textarea } from "@/components/ui/textarea"; // Assuming Label and Textarea exist in ui as per standard shadcn/custom setup.
import { Label } from "@/components/ui/label";       // Need to verify if Label exists, usually it does in this stack. If not I'll fall back closer to standard HTML or check imports.
import { cn } from "@/lib/utils"; // Assuming a utility for class names exists.

interface RatingDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (rating: number, comment: string) => void;
    loading?: boolean;
}

export function RatingDialog({
    open,
    onOpenChange,
    onSubmit,
    loading = false,
}: RatingDialogProps) {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");

    const handleSubmit = () => {
        onSubmit(rating, comment);
    };

    const handleStarClick = (selectedRating: number) => {
        setRating(selectedRating);
    };

    const handleStarMouseEnter = (hoveredRating: number) => {
        setHoverRating(hoveredRating);
    };

    const handleStarMouseLeave = () => {
        setHoverRating(0);
    };

    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Calificar Servicio"
            submitText="Enviar Calificación"
            cancelText="Cancelar"
            loading={loading}
            onSubmit={handleSubmit}
            submitDisabled={rating === 0}
        >
            <div className="flex flex-col gap-6">
                <div className="flex flex-col items-center justify-center gap-2">
                    <Label className="text-base font-medium">¿Cómo estuvo tu experiencia?</Label>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className="focus:outline-none transition-transform hover:scale-110"
                                onClick={() => handleStarClick(star)}
                                onMouseEnter={() => handleStarMouseEnter(star)}
                                onMouseLeave={handleStarMouseLeave}
                            >
                                <Star
                                    className={cn(
                                        "h-10 w-10 transition-colors",
                                        (hoverRating || rating) >= star
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "fill-muted text-muted-foreground"
                                    )}
                                />
                            </button>
                        ))}
                    </div>
                    <span className="text-sm text-muted-foreground h-5">
                        {hoverRating > 0 ? getRatingLabel(hoverRating) : (rating > 0 ? getRatingLabel(rating) : "")}
                    </span>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="comment">Comentario (opcional)</Label>
                    <Textarea
                        id="comment"
                        placeholder="Cuéntanos más sobre tu pedido..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="resize-none min-h-[100px]"
                    />
                </div>
            </div>
        </FormDialog>
    );
}

function getRatingLabel(rating: number): string {
    switch (rating) {
        case 1: return "Muy malo";
        case 2: return "Malo";
        case 3: return "Regular";
        case 4: return "Bueno";
        case 5: return "Excelente";
        default: return "";
    }
}
