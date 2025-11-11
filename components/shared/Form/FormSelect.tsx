import React from "react";
import {Label} from "@/components/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";

interface FormSelectProps {
    id: string;
    label: string;
    placeholder: string;
    options: { value: string; label: string }[];
    value?: string;
    onValueChange: (value: string) => void;
    disabled?: boolean;
}

export function FormSelect({id, label, placeholder, options, value, onValueChange, disabled}: FormSelectProps) {
    console.log(placeholder)
    return (
        <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor={id} className="text-right">
                {label}
            </Label>
            <Select onValueChange={onValueChange} disabled={disabled} value={value}>
                <SelectTrigger className="col-span-3 w-full" id={id}>
                    <SelectValue placeholder={placeholder}/>
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
