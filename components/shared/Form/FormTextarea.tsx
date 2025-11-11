import React from "react";
import {Textarea} from "@/components/ui/textarea";
import {Label} from "@/components/ui/label";

interface FormTextareaProps extends React.ComponentProps<"textarea"> {
    id: string;
    label: string;
    value?: string;
    type?: string;
}

export function FormTextarea({id, label, ...props}: FormTextareaProps) {
    return (
        <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor={id} className="text-right">
                {label}
            </Label>
            <Textarea id={id} className="col-span-3" {...props} />
        </div>
    );
}
