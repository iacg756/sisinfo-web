"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    handleSearch: (e: React.FormEvent) => Promise<void>;
    loading: boolean;
}

export function SearchBar({ searchTerm, setSearchTerm, handleSearch, loading }: SearchBarProps) {
    return (
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
            <Input
                type="text"
                placeholder="Buscar por nombre o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-grow"
            />
            <Button type="submit" disabled={loading}>
                {loading ? "Buscando..." : "Buscar"}
            </Button>
        </form>
    );
}
