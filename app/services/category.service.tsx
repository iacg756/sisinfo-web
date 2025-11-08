// app/services/category.service.tsx
import CategoryModel from "../models/category.model";
import { instance } from "../utils/axios"; 

// 1. READ: Obtener todas las categorías (GET /api/categories)
export const getCategories = async () => {
    const response = await instance.get('/categories');
    return response.data.categories; // Asumiendo que la respuesta es { "categories": [...] }
}

// 2. CREATE: Crear una nueva categoría (POST /api/categories)
export const createCategory = async (category: Partial<CategoryModel>) => {
    const response = await instance.post('/categories', {
        categoryName: category.categoryName
    });
    return response.data;
}

// 3. UPDATE: Actualizar una categoría (PUT /api/categories/{id})
export const updateCategory = async (idCategoria: number, newName: string) => {
    const response = await instance.put(`/categories/${idCategoria}`, {
        categoryName: newName
    });
    return response.data;
}

// 4. DELETE: Eliminar una categoría (DELETE /api/categories/{id})
export const deleteCategory = async (idCategoria: number) => {
    const response = await instance.delete(`/categories/${idCategoria}`);
    return response.data; // El backend devuelve 204 No Content, pero la función maneja la petición.
}