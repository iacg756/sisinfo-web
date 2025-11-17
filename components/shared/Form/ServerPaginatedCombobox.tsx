"use client";

import * as React from "react";
import {Check, ChevronsUpDown, Loader2} from "lucide-react";
import {useDebounce} from "@/hooks/use-debounce";
import {cn} from "@/lib/utils/cn";
import {Button} from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

export interface ComboboxOption {
    value: string;
    label: string;
}

interface ServerPaginatedComboboxProps {
    id: string;
    value: string | undefined;
    onSelect: (value: string) => void;

    // Data fetching and state
    options: ComboboxOption[];
    totalCount: number;
    isLoading: boolean;
    fetchNextPage: () => void;
    onSearchChange: (search: string) => void;

    // Customization
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    disabled?: boolean;
    className?: string;
}

export function ServerPaginatedCombobox({
                                            id,
                                            value,
                                            onSelect,
                                            options,
                                            totalCount,
                                            isLoading,
                                            fetchNextPage,
                                            onSearchChange,
                                            placeholder = "Seleccionar...",
                                            searchPlaceholder = "Buscar...",
                                            emptyText = "No se encontraron resultados.",
                                            disabled = false,
                                            className,
                                        }: ServerPaginatedComboboxProps) {
    const [open, setOpen] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    React.useEffect(() => {
        onSearchChange(debouncedSearchTerm);
    }, [debouncedSearchTerm, onSearchChange]);

    const hasMore = options.length < totalCount;

    const selectedLabel = React.useMemo(() => {
        return options.find((option) => option.value === value)?.label;
    }, [options, value]);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn("w-full justify-between overflow-hidden", className)}
                    disabled={disabled}
                    id={id}
                >
                    <span className="truncate">
                        {value && selectedLabel ? selectedLabel : placeholder}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50"/>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[500px] p-0" align="start">
                <Command filter={() => 1}>
                    <CommandInput
                        placeholder={searchPlaceholder}
                        value={searchTerm}
                        onValueChange={setSearchTerm}
                    />
                    <CommandList>
                        {isLoading && options.length === 0 ? (
                            <div className="p-4 flex justify-center items-center">
                                <Loader2 className="h-6 w-6 animate-spin" />
                            </div>
                        ) : (
                            <CommandEmpty>{emptyText}</CommandEmpty>
                        )}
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
                        {hasMore && (
                            <CommandItem
                                onSelect={() => {
                                    fetchNextPage();
                                }}
                                className="justify-center text-center text-sm text-muted-foreground cursor-pointer"
                            >
                                {isLoading ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    "Cargar más"
                                )}
                            </CommandItem>
                        )}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
