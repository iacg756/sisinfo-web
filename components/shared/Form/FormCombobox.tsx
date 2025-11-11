"use client";

import * as React from "react";
import {Check, ChevronsUpDown} from "lucide-react";

import {cn} from "@/lib/utils/cn";
import {Button} from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {Label} from "@/components/ui/label";

interface ComboboxOption {
    value: string;
    label: string;
}

interface FormComboboxProps {
    id: string;
    label: string;
    options: ComboboxOption[];
    value: string | null;
    onSelect: (value: string) => void;
    searchPlaceholder: string;
    emptyText: string;
    selectText: string;
    disabled?: boolean;
}

export function FormCombobox({
                                 id,
                                 label,
                                 options,
                                 value,
                                 onSelect,
                                 searchPlaceholder,
                                 emptyText,
                                 selectText,
                                 disabled = false,
                             }: FormComboboxProps) {
    const [open, setOpen] = React.useState(false);

    return (
        <div className="grid grid-cols-4 items-center gap-4 w-full">
            <Label htmlFor={id} className="text-right">
                {label}
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full col-span-3 justify-between"
                        disabled={disabled}
                        id={id}
                    >
                        {value
                            ? options.find((option) => option.value === value)?.label
                            : selectText}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50"/>
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[300px] p-0">
                    <Command>
                        <CommandInput placeholder={searchPlaceholder}/>
                        <CommandEmpty>{emptyText}</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => (
                                <CommandItem
                                    key={option.value}
                                    value={option.label}
                                    onSelect={() => {
                                        onSelect(option.value);
                                        setOpen(false);
                                    }}
                                >
                                    <Check
                                        className={cn(
                                            "mr-2 h-4 w-4",
                                            value === option.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                    {option.label}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}
