# 📦 Mercado Lite - Frontend Next.js

Guía completa de arquitectura, buenas prácticas y estándares de desarrollo para el equipo de Mercado Lite.

## 📑 Tabla de Contenidos

1. [Visión General](#-visión-general)
2. [Stack Tecnológico](#-stack-tecnológico)
3. [Estructura del Proyecto](#-estructura-del-proyecto)
4. [Principios Arquitectónicos](#-principios-arquitectónicos)
5. [Guía de Desarrollo](#-guía-de-desarrollo)
6. [Servicios y API](#-servicios-y-api)
7. [Custom Hooks](#-custom-hooks)
8. [Gestión de Tipos](#-gestión-de-tipos)
9. [Componentes y UI](#-componentes-y-ui)
10. [Estándares de Código](#-estándares-de-código)
11. [Code Review Checklist](#-code-review-checklist)
12. [Configuración del Entorno](#-configuración-del-entorno)
13. [Troubleshooting Común](#-troubleshooting-común)

---

## 🎯 Visión General

**Mercado Lite** es una plataforma e-commerce moderna construida con Next.js y React. El frontend se comunica con un
backend NestJS que proporciona todas las APIs necesarias para operaciones de catálogo, pedidos, usuarios y
administración.

### Características Principales

- ✅ **Arquitectura Modular**: Organización por características para máxima escalabilidad
- ✅ **Type-Safe**: TypeScript puro con interfaces compartidas con backend
- ✅ **Componentes Reutilizables**: shadcn/ui + componentes custom personalizados
- ✅ **Data Layer Limpia**: Separación clara entre servicios, hooks y componentes
- ✅ **CORS Configurado**: Comunicación segura con backend NestJS
- ✅ **Internacionalización**: UI en español, código en inglés

---

## 🛠️ Stack Tecnológico

| Tecnología       | Versión | Propósito                      |
|------------------|---------|--------------------------------|
| **Next.js**      | 15+     | Framework React con App Router |
| **React**        | 18+     | Librería de UI                 |
| **TypeScript**   | 5+      | Type-safety en todo el código  |
| **Tailwind CSS** | 3+      | Estilos utility-first          |
| **shadcn/ui**    | Latest  | Componentes UI accesibles      |
| **Axios**        | 1.4+    | Cliente HTTP para API calls    |
| **ESLint**       | Latest  | Linting y calidad de código    |

---

## 📁 Estructura del Proyecto

```
src/
├── app/                              # Next.js App Router
│   ├── (auth)/                      # Grupo de rutas: Autenticación
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   │
│   ├── admin/                       # Grupo de rutas: Panel de administración
│   │   ├── layout.tsx               # Layout específico del admin
│   │   ├── categorias/
│   │   │   ├── page.tsx
│   │   │   └── _components/         # Componentes específicos de esta ruta
│   │   │       ├── CategoriasTable.tsx
│   │   │       └── CreateCategoriaForm.tsx
│   │   ├── productos/
│   │   │   └── page.tsx
│   │   └── ordenes/
│   │       └── page.tsx
│   │
│   ├── layout.tsx                   # Layout raíz
│   ├── page.tsx                     # Home page
│   └── globals.css                  # Estilos globales
│
├── components/                       # Componentes compartidos globalmente
│   ├── layout/                      # Componentes de layout reutilizables
│   │   ├── Header.tsx
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   │
│   └── ui/                          # Primitivos de shadcn/ui
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       └── index.ts                 # Re-exportación centralizada
│
├── features/                        # Organización por características (FEATURE-SLICED)
│   ├── categorias/                  # Feature: Gestión de categorías
│   │   ├── services/                # SERVICIO COMPARTIDO: Lógica de API para categorías
│   │   │   └── categorias.service.ts
│   │   │
│   │   ├── hooks/                   # Hooks específicos para un contexto o compartidos
│   │   │   ├── useAdminCategorias.ts   # Hook para la gestión de categorías en el panel admin
│   │   │   └── useClienteCategorias.ts # Hook para mostrar categorías a los clientes
│   │   │
│   │   ├── components/              # Componentes de UI, separados por contexto
│   │   │   ├── admin/               # Componentes para el panel de administración
│   │   │   │   ├── CategoriaForm.tsx
│   │   │   │   └── CategoriasDataTable.tsx
│   │   │   └── cliente/             # Componentes para la tienda del cliente
│   │   │       ├── CategoriaCard.tsx
│   │   │       └── CategoriasList.tsx
│   │   │
│   │   ├── types.ts                 # Types específicos del feature (OPCIONAL)
│   │   └── index.ts                 # Barrel export
│   │
│   ├── productos/                   # Feature: Gestión de productos
│   │   ├── services/
│   │   ├── hooks/
│   │   └── components/
│   │       ├── admin/
│   │       └── cliente/
│   │
│   ├── ordenes/                     # Feature: Gestión de órdenes
│   │   ├── services/
│   │   ├── hooks/
│   │   └── components/
│   │
│   └── auth/                        # Feature: Autenticación
│       ├── services/
│       ├── hooks/
│       └── components/
│
├── lib/                             # Librerías y utilidades
│   ├── axios/                       # Configuración de Axios
│   │   ├── client.ts                # Instancia configurada de Axios
│   │   ├── interceptors.ts          # Interceptors globales
│   │   └── index.ts
│   │
│   └── utils/                       # Funciones utilitarias
│       ├── cn.ts                    # Utility para Tailwind classes
│       └── validators.ts            # Validadores de datos
│
├── services/                        # Servicios globales (API, storage, etc.)
│   ├── api/
│   │   ├── base.service.ts          # Clase base abstracta para servicios
│   │   └── index.ts
│   │
│   └── storage/                     # Servicios de almacenamiento
│       ├── localStorage.service.ts
│       └── sessionStorage.service.ts
│
├── hooks/                           # Custom hooks compartidos globalmente
│   ├── useAuth.ts
│   ├── useDebounce.ts
│   ├── useFetch.ts
│   └── index.ts
│
├── constants/                       # Constantes de la aplicación
│   ├── routes.ts                    # Rutas disponibles
│   ├── config.ts                    # Configuración global
│   └── errors.ts                    # Mensajes de error estándar
│
├── types/                           # Tipos COMPARTIDOS con backend
│   └── index.ts                     # Único archivo: interfaces + types + DTOs
│
└── middleware.ts                    # Middleware de Next.js (autenticación, etc.)
```

### 📌 Puntos Clave de la Estructura

1. **Feature-Based**: Cada feature (`categorias`, `productos`, etc.) es autocontenida. Para evitar duplicación entre contextos (ej. `admin` y `cliente`), los servicios de API son compartidos. Los componentes y hooks se organizan por contexto dentro de la feature cuando su lógica o UI difieren.
2. **Layered Architecture**:
    - **UI Layer**: `app/` y `features/*/components/`
    - **State/Logic Layer**: `features/*/hooks/`
    - **Data Layer**: `features/*/services/` y `services/api/`
3. **Colocación**: Componentes específicos de una ruta van en `_components/` dentro de esa ruta.
4. **Barrel Exports**: Usa `index.ts` en cada carpeta para re-exportar de forma limpia.

---

## 🏗️ Principios Arquitectónicos

### 1. **Separación de Responsabilidades**

Cada capa tiene una responsabilidad única:

```
┌─────────────────────────────────────────┐
│          COMPONENTES (UI Layer)         │
│  - Renderizar elementos en pantalla    │
│  - Pasar datos a custom hooks          │
└─────────────┬───────────────────────────┘
              │ (utiliza)
┌─────────────▼───────────────────────────┐
│        CUSTOM HOOKS (State Layer)       │
│  - Gestionar estado de datos           │
│  - Llamar métodos de servicios         │
│  - Manejar loading, error, success     │
└─────────────┬───────────────────────────┘
              │ (utiliza)
┌─────────────▼───────────────────────────┐
│         SERVICIOS (API Layer)           │
│  - Comunicarse con backend             │
│  - Transformar respuestas              │
│  - Manejar errores HTTP                │
└─────────────────────────────────────────┘
```

### 2. **DRY (Don't Repeat Yourself)**

Evita duplicación de código:

- ✅ Lógica compartida en custom hooks
- ✅ Componentes reutilizables en `components/`
- ✅ Tipos centralizados en `types/index.ts`

### 3. **Convenciones Naming**

| Elemento                | Formato                           | Ejemplo                                |
|-------------------------|-----------------------------------|----------------------------------------|
| **Componentes**         | `PascalCase`                      | `CategoriaCard.tsx`, `ProductList.tsx` |
| **Custom Hooks**        | `useCamelCase`                    | `useCategorias.ts`, `useSearch.ts`     |
| **Servicios**           | `PascalCase` + `Service`          | `CategoriasService`, `ProductsService` |
| **Archivos**            | `camelCase.ts` o `PascalCase.tsx` | `categorias.service.ts`, `Button.tsx`  |
| **Funciones/Variables** | `camelCase`                       | `fetchData()`, `isLoading`             |
| **Interfaces**          | `PascalCase`                      | `Categoria`, `CreateCategoriaDto`      |
| **Types**               | `PascalCase`                      | `ProductoEstado`, `PedidoMetodoPago`   |

---

## 👨‍💻 Guía de Desarrollo

### Configurar tu Entorno

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd mercado-lite-frontend

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env.local
cp .env.example .env.local

# 4. Configurar variables de entorno
# Editar .env.local y establecer:
NEXT_PUBLIC_API_URL=http://localhost:3000

# 5. Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:4000`.

### Desarrollo de una Nueva Característica

Supongamos que necesitas implementar un CRUD de categorías.

**Paso 1: Crear la estructura de carpetas**

Define si la feature tendrá componentes para un solo contexto (ej. `auth`) o múltiples (ej. `admin` y `cliente`).

```bash
# Para una feature con contextos admin y cliente
mkdir -p src/features/categorias/{services,hooks,components/admin,components/cliente}
```

**Paso 2: Crear el servicio (`categorias.service.ts`)**

```typescript
// src/features/categorias/services/categorias.service.ts
import {BaseService} from '@/services/api/base.service';
import type {Categoria, CreateCategoriaDto} from '@/types';

class CategoriasService extends BaseService {
    constructor() {
        super('/categoria');
    }

    async getAll(): Promise<Categoria[]> {
        return this.get<Categoria[]>('');
    }

    async getById(id: number): Promise<Categoria> {
        return this.get<Categoria>(`/${id}`);
    }

    async search(query: string): Promise<Categoria[]> {
        return this.get<Categoria[]>(`/like/${query}`);
    }

    async create(data: CreateCategoriaDto): Promise<Categoria> {
        return this.post<Categoria, CreateCategoriaDto>('', data);
    }

    async update(id: number, data: Partial<Categoria>): Promise<Categoria> {
        return this.put<Categoria, Partial<Categoria>>(`/${id}`, data);
    }

    async delete(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const categoriasService = new CategoriasService();
```

**Paso 3: Crear custom hooks**

Crea hooks específicos para cada contexto si la lógica de estado es diferente. Por ejemplo, un hook para el cliente que solo lee datos y otro para el admin que incluye mutaciones.

```typescript
// src/features/categorias/hooks/useClienteCategorias.ts
import {useState, useEffect, useCallback} from 'react';
import {categoriasService} from '../services/categorias.service';
import type {Categoria} from '@/types';

// Hook para el cliente: solo necesita leer y mostrar las categorías.
export function useClienteCategorias() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchCategorias = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Usamos un método del servicio que puede ser específico para el cliente
            const result = await categoriasService.getAllCliente(); 
            setCategorias(result);
        } catch (err) {
            setError(err as Error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategorias();
    }, [fetchCategorias]);

    return {categorias, isLoading, error, refetch: fetchCategorias};
}
```

Para el panel de administración, podrías crear un hook `useAdminCategorias` que utilice un hook de CRUD genérico o implemente lógica para crear, actualizar y eliminar.

**Paso 4: Crear componentes**

Coloca los componentes en la carpeta del contexto correspondiente (`admin` o `cliente`).

```typescript
// src/features/categorias/components/admin/CategoriasTable.tsx
'use client';

import {useAdminCategorias} from '../../hooks/useAdminCategorias'; // Usamos el hook de admin
import {Button} from '@/components/ui/button';

export function CategoriasTable() {
    // Suponiendo que useAdminCategorias retorna la data y funciones de CRUD
    const {categorias, isLoading, error, deleteCategoria} = useAdminCategorias();

    if (isLoading) return <div>Cargando...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <div>
            {/* ...código de la tabla para mostrar categorías... */}
        </div>
    );
}
```

**Paso 5: Usar en la página**

Finalmente, importa el componente específico del contexto en la página correspondiente.

```typescript
// src/app/admin/categorias/page.tsx
import {CategoriasTable} from '@/features/categorias/components/admin/CategoriasTable';

export default function CategoriesAdminPage() {
    return (
        <div>
            <h1>Gestión de Categorías</h1>
            <CategoriasTable />
        </div>
    );
}
```

---

## 🔌 Servicios y API

### BaseService: La Clase Base de Todos los Servicios

```typescript
// src/services/api/base.service.ts
import apiClient from '@/lib/axios/client';
import type {AxiosResponse} from 'axios';

export abstract class BaseService {
    protected baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    protected async get<T>(endpoint: string): Promise<T> {
        const response: AxiosResponse<T> = await apiClient.get(
            `${this.baseUrl}${endpoint}`
        );
        return response.data;
    }

    protected async post<T, D>(endpoint: string, data: D): Promise<T> {
        const response: AxiosResponse<T> = await apiClient.post(
            `${this.baseUrl}${endpoint}`,
            data
        );
        return response.data;
    }

    protected async put<T, D>(endpoint: string, data: D): Promise<T> {
        const response: AxiosResponse<T> = await apiClient.put(
            `${this.baseUrl}${endpoint}`,
            data
        );
        return response.data;
    }

    protected async delete<T>(endpoint: string): Promise<T> {
        const response: AxiosResponse<T> = await apiClient.delete(
            `${this.baseUrl}${endpoint}`
        );
        return response.data;
    }
}
```

### Configuración de Axios

```typescript
// src/lib/axios/client.ts
import axios from 'axios';

const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

// Interceptor: Agregar token de autenticación
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor: Manejar errores globales
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expirado o no autorizado
            localStorage.removeItem('authToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default apiClient;
```

### Crear un Servicio Nuevo

Siempre extiende de `BaseService`:

```typescript
// src/features/productos/services/productos.service.ts
import {BaseService} from '@/services/api/base.service';
import type {Producto, CreateProductoDto} from '@/types';

class ProductosService extends BaseService {
    constructor() {
        super('/productos'); // Base endpoint
    }

    async getAllByCategoria(categoriaId: number): Promise<Producto[]> {
        return this.get<Producto[]>(`/categoria/${categoriaId}`);
    }

    async getById(id: number): Promise<Producto> {
        return this.get<Producto>(`/${id}`);
    }

    async create(data: CreateProductoDto): Promise<Producto> {
        return this.post<Producto, CreateProductoDto>('', data);
    }

    async update(id: number, data: Partial<Producto>): Promise<Producto> {
        return this.put<Producto, Partial<Producto>>(`/${id}`, data);
    }

    async delete(id: number): Promise<void> {
        return this.delete<void>(`/${id}`);
    }
}

export const productosService = new ProductosService();
```

---

## 🎣 Custom Hooks

Los custom hooks son la pieza clave que conecta servicios con componentes. Encapsulan la lógica de estado y
data-fetching.

### Tipos de Hooks

#### 1. **Query Hooks** (Obtener datos)

```typescript
// Obtener lista de datos
export function useCategorias() {
    const [data, setData] = useState<Categoria[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = useCallback(async () => {
        try {
            setIsLoading(true);
            const result = await categoriasService.getAll();
            setData(result);
        } catch (err) {
            setError(err as Error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {data, isLoading, error, refetch: fetchData};
}
```

#### 2. **Search Hooks** (Búsqueda con debounce)

```typescript
// src/features/categorias/hooks/useSearchCategorias.ts
export function useSearchCategorias(query: string) {
    const [data, setData] = useState<Categoria[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const debouncedQuery = useDebounce(query, 500);

    useEffect(() => {
        if (!debouncedQuery) {
            setData([]);
            return;
        }

        const search = async () => {
            setIsLoading(true);
            try {
                const result = await categoriasService.search(debouncedQuery);
                setData(result);
            } finally {
                setIsLoading(false);
            }
        };

        search();
    }, [debouncedQuery]);

    return {data, isLoading};
}
```

#### 3. **Mutation Hooks** (Crear, actualizar, eliminar)

```typescript
// src/features/categorias/hooks/useCategoriaMutations.ts
export function useCategoriaMutations() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const create = async (data: CreateCategoriaDto) => {
        setIsLoading(true);
        setError(null);
        try {
            return await categoriasService.create(data);
        } catch (err) {
            setError(err as Error);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const update = async (id: number, data: Partial<Categoria>) => {
        setIsLoading(true);
        setError(null);
        try {
            return await categoriasService.update(id, data);
        } catch (err) {
            setError(err as Error);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const remove = async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            return await categoriasService.delete(id);
        } catch (err) {
            setError(err as Error);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {create, update, remove, isLoading, error};
}
```

### Usar Hooks en Componentes

```typescript
// src/features/categorias/components/CategoriasPage.tsx
'use client';

import {useCategorias} from '../hooks/useCategorias';
import {useCategoriaMutations} from '../hooks/useCategoriaMutations';

export function CategoriasPage() {
    const {data, isLoading, error, refetch} = useCategorias();
    const {create, isLoading: isCreating} = useCategoriaMutations();

    const handleCreateCategoria = async () => {
        try {
            await create({nombre: 'Nueva Categoría', descripcion: ''});
            await refetch(); // Recargar la lista
        } catch (err) {
            console.error('Error creando categoría:', err);
        }
    };

    if (isLoading) return <p>Cargando
...
    </p>;
    if (error) return <p>Error
:
    {
        error.message
    }
    </p>;

    return (
        <div>
            <button onClick = {handleCreateCategoria}
    disabled = {isCreating} >
        {isCreating ? 'Creando...' : 'Crear Categoría'}
        < /button>
        < ul >
        {
            data.map((cat) => (
                <li key = {cat.id} > {cat.nombre} < /li>
            ))
        }
        < /ul>
        < /div>
)
    ;
}
```

---

## 📝 Gestión de Tipos

Todos los tipos, interfaces y DTOs se centralizan en **`src/types/index.ts`**. Este archivo es compartido con el
backend.

### Estructura de Tipos

```typescript
// src/types/index.ts

// ============================================================
// INTERFACES - Entidades del dominio
// ============================================================

export interface Categoria {
    id: number;
    nombre: string;
    descripcion: string;
}

export interface Producto {
    id: number;
    sku: string;
    nombre: string;
    descripcion: string;
    precio: number;
    foto_url: string;
    estado_disponibilidad: ProductoEstado;
    categoria: Categoria;
}

// ============================================================
// TYPES - Estados, Unions, etc.
// ============================================================

export type ProductoEstado = 'disponible' | 'agotado' | 'descontinuado';
export type PedidoEstado = 'pendiente' | 'en_proceso' | 'entregado';

// ============================================================
// DTOs - Data Transfer Objects (para peticiones al backend)
// ============================================================

export type CreateCategoriaDto = Omit<Categoria, 'id'>;
export type CreateProductoDto = Omit<Producto, 'id'> & { categoriaId: number };

// ============================================================
// Respuestas de API
// ============================================================

export interface ApiResponse<T> {
    data: T;
    message?: string;
    status: 'success' | 'error';
}
```

### Regla: Interfaces vs Types

- **`interface`**: Para objetos/entidades que se comparten con el backend
- **`type`**: Para uniones, literales, y tipos auxiliares

---

## 🎨 Componentes y UI

### Estructura de Componentes

1. **Componentes de shadcn/ui** en `components/ui/`
2. **Composiciones reutilizables** en `components/shared/`
3. **Componentes específicos de feature** en `features/[feature]/components/`

### Crear un Componente

```typescript
// src/features/categorias/components/CategoriaCard.tsx
'use client';

import {Card} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import type {Categoria} from '@/types';

interface CategoriaCardProps {
    categoria: Categoria;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
}

export function CategoriaCard({
                                  categoria,
                                  onEdit,
                                  onDelete
                              }: CategoriaCardProps) {
    return (
        <Card className = "p-4" >
        <h3 className = "text-lg font-semibold" > {categoria.nombre} < /h3>
            < p
    className = "text-sm text-gray-600" > {categoria.descripcion} < /p>
        < div
    className = "mt-4 flex gap-2" >
        {onEdit && (
            <Button
                variant = "outline"
    onClick = {()
=>
    onEdit(categoria.id)
}
>
    Editar
    < /Button>
)
}
    {
        onDelete && (
            <Button
                variant = "destructive"
        onClick = {()
    =>
        onDelete(categoria.id)
    }
    >
        Eliminar
        < /Button>
    )
    }
    </div>
    < /Card>
)
    ;
}
```

### Props Tipados

```typescript
// ✅ CORRECTO
interface ComponentProps {
    title: string;
    count?: number;
    onClick: (id: number) => void;
}

export function MyComponent({title, count, onClick}: ComponentProps) {
    return <div>{title} < /div>;
}

// ❌ EVITAR
export function MyComponent({title, count, onClick}: any) {
    return <div>{title} < /div>;
}
```

---

## ✅ Estándares de Código

### Estilos de Código

1. **Uso de `'use client'` en componentes interactivos**

```typescript
'use client'; // Declara que es un Client Component

import {useState} from 'react';

export function InteractiveComponent() {
    const [count, setCount] = useState(0);
    return <button onClick = {()
=>
    setCount(count + 1)
}>
    {
        count
    }
    </button>;
}
```

2. **Comentarios solo para lógica compleja**

```typescript
// ✅ BUENO
// Implementar debounce para evitar múltiples llamadas de API
const debouncedQuery = useDebounce(query, 500);

// ❌ MALO
// Incrementar el contador
setCount(count + 1);
```

3. **Variables descriptivas**

```typescript
// ✅ BUENO
const isUserAuthenticated = user !== null;
const shouldShowLoadingSpinner = isLoading && !data;

// ❌ MALO
const a = user !== null;
const b = isLoading && !data;
```

4. **Funciones pequeñas y enfocadas**

```typescript
// ✅ BUENO - Función hace una cosa
export function formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
}

// ❌ MALO - Función hace múltiples cosas
export function processData(data: any) {
    // Format, validate, transform, etc.
}
```

5. **Sin código comentado sin razón**

```typescript
// ❌ NO HACER ESTO
// const oldFunction = () => { ... };
// const oldValue = someCalculation();

// ✅ HAZ ESTO
// Si necesitas mantener histórico, usa Git
const newFunction = () => { ...
};
```

---

## 🔍 Code Review Checklist

Cuando revises un pull request, verifica estos puntos:

### Arquitectura

- ✅ El código está en la carpeta correcta según la estructura
- ✅ No hay servicios importando componentes (dirección de dependencias correcta)
- ✅ Lógica de negocio está en hooks/servicios, no en componentes
- ✅ No hay archivos sueltos fuera de las carpetas de features

### Servicios y API

- ✅ Todas las llamadas API están en servicios, no en componentes
- ✅ Los servicios extienden de `BaseService`
- ✅ No hay `import axios from 'axios'` en componentes
- ✅ Manejo de errores en servicios (try-catch)

### Custom Hooks

- ✅ Hook tiene un nombre que comienza con `use`
- ✅ Hook retorna objeto con `data`, `isLoading`, `error`
- ✅ Hook incluye función `refetch` para recargar datos
- ✅ No hay múltiples responsabilidades en un hook

### TypeScript

- ✅ No hay `any` sin justificación
- ✅ Interfaces/Types están centralizados en `types/index.ts`
- ✅ Todos los props de componentes son tipados
- ✅ No hay `as` (type assertion) innecesarios

### Componentes

- ✅ Componentes son menores a 300 líneas
- ✅ Props están tipadas con `interface ComponentProps`
- ✅ Tiene `'use client'` si usa hooks de React
- ✅ No hay console.logs en código de producción

### Testing

- ✅ No hay errores de consola
- ✅ Comportamiento está documentado o es obvio
- ✅ Nombres de variables/funciones son descriptivos

---

## 🔧 Configuración del Entorno

### Variables de Entorno (`.env.local`)

```env
# API
NEXT_PUBLIC_API_URL=http://localhost:3000

# Autenticación (si aplica)
NEXT_PUBLIC_AUTH0_DOMAIN=tu-dominio.auth0.com
NEXT_PUBLIC_AUTH0_CLIENT_ID=tu-client-id

# Otras configuraciones
NODE_ENV=development
```

### Instalación de Dependencias

```bash
# Instalar todo
npm install

# Agregar nueva dependencia
npm install nombre-del-paquete

# Agregar devDependency
npm install --save-dev nombre-del-paquete
```

### Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Inicia servidor en puerto 4000

# Compilación
npm run build            # Build para producción
npm run start            # Corre versión build (producción)

# Linting y testing
npm run lint             # Ejecuta ESLint
npm run lint:fix         # Arregla errores automáticamente

# Limpieza
npm run clean            # Elimina carpetas de build
```

---

## 🐛 Troubleshooting Común

### Error: CORS Policy Violation

**Síntoma**: `Access to XMLHttpRequest blocked by CORS policy`

**Solución**:

1. Verifica que el backend NestJS tiene CORS habilitado en `main.ts`
2. Comprueba que `ALLOWED_ORIGINS` incluye `http://localhost:4000`
3. Verifica que axios tiene `withCredentials: true` si necesita credentials

```typescript
// Backend (main.ts)
app.enableCors({
    origin: ['http://localhost:4000'],
    credentials: true,
});
```

### Error: Module not found

**Síntoma**: `Cannot find module '@/features/...'`

**Solución**:

1. Verifica que `tsconfig.json` tiene configurados los path aliases
2. Comprueba que el archivo existe en la ruta correcta
3. Reinicia el servidor: `npm run dev`

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": [
        "./src/*"
      ]
    }
  }
}
```

### Error: Hook Rules Violation

**Síntoma**: `Invalid hook call`

**Solución**:

1. Asegúrate de tener `'use client'` en componentes que usan hooks
2. Los hooks solo se pueden llamar desde componentes o custom hooks
3. Los hooks no pueden estar dentro de condicionales

```typescript
'use client'; // NECESARIO

export function MyComponent() {
    const {data} = useCategorias(); // ✅ Correcto
    return <div>{data} < /div>;
}
```

### Rendimiento Lento

**Solución**:

1. Usa `useCallback` en hooks para evitar re-renders innecesarios
2. Implementa debounce en búsquedas con `useDebounce`
3. Usa `React.memo` para componentes que reciben props complejas

### API no Responde

**Checklist**:

- ✅ ¿El backend está corriendo en el puerto correcto?
- ✅ ¿Las rutas backend están correctas?
- ✅ ¿El método HTTP es el correcto (GET/POST/etc)?
- ✅ ¿Hay un token de autenticación válido?
- ✅ ¿El backend retorna el formato esperado?

---

## 📚 Recursos Útiles

- [Next.js Documentation](https://nextjs.org/docs)
- [React Hooks](https://react.dev/reference/react/hooks)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Axios Documentation](https://axios-http.com/docs/intro)

---

## 🤝 Contribuir

### Proceso de Pull Request

1. **Crear rama** desde `develop`: `git checkout -b feature/descripcion`
2. **Desarrollar** siguiendo los estándares de este README
3. **Hacer commit** con mensajes descriptivos: `git commit -m "feat: agregar componente X"`
4. **Push** a tu rama: `git push origin feature/descripcion`
5. **Crear PR** contra `develop` con descripción clara
6. **Code Review**: Al menos 1 aprobación requerida
7. **Merge** cuando todos los comentarios estén resueltos

### Mensaje de Commit

```
feat: agregar hook useCategorias
fix: corregir error en CategoriaForm
docs: actualizar README con nuevas prácticas
style: formatear código según prettier
refactor: reorganizar estructura de carpetas
```

---

## 📞 Contacto y Soporte

Si tienes preguntas sobre la arquitectura o necesitas aclaraciones:

- 📧 Contacta al líder técnico
- 💬 Usa los comentarios en el PR para discusiones
- 📚 Revisa este README primero

---

**Última actualización**: Noviembre 2025  
**Versión**: 1.0  
**Equipo**: Desarrollo Frontend - Mercado Lite
