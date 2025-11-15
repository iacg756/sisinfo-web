import React from "react";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

interface FormInputProps extends React.ComponentProps<"input"> {
    id: string;
    label: string;
    value?: string | number;
    type?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled?: boolean;
}

export function FormInput({id, label, ...props}: FormInputProps) {
    return (
        <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor={id}>
                {label}
            </Label>
            <Input id={id} className="col-span-3" {...props} />
        </div>
    );
}
