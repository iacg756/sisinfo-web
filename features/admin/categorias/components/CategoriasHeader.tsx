"use client";

import {CreateCategoriaDialog} from "./CreateCategoriaDialog";

interface CategoriasHeaderProps {
    loading: boolean;
    handleCreate: (name: string, description: string) => Promise<void>;
}

export function CategoriasHeader({loading, handleCreate}: CategoriasHeaderProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold">Gestión de Categorías</h1>
            <CreateCategoriaDialog loading={loading} handleCreate={handleCreate}/>
        </div>
    );
}
