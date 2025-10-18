# Mercado Lite - Cliente Web (Frontend) 🛒

## Descripción

Este es el repositorio del cliente web para la plataforma **Mercado Lite**. Es una aplicación moderna construida con **Next.js** y **React**, diseñada para consumir la API de nuestro backend en NestJS.

Este proyecto contiene toda la interfaz de usuario, incluyendo el e-commerce para los clientes y el panel de administración (dashboard) para el personal interno.

---

## Stack Tecnológico Principal

- **Framework:** [Next.js](https://nextjs.org/) / [React](https://reactjs.org/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [**shadcn/ui**](https://ui.shadcn.com/)
  - **Importante:** `shadcn/ui` no es una librería de componentes tradicional. Los componentes se añaden a través de su CLI y el código vive directamente en `src/components/ui`, lo que nos da control total para modificarlos.

---

## 🚀 Empezando

Sigue estos pasos para levantar el entorno de desarrollo local:

1.  **Clonar el repositorio:**

    ```bash
    git clone [https://github.com/Alee053/mercado-lite-web.git](https://github.com/Alee053/mercado-lite-web.git)
    cd mercado-lite-web
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

---

## 📜 Scripts Disponibles

- **Correr en modo de desarrollo:**
  Inicia el servidor de desarrollo en `http://localhost:4000`.

  ```bash
  npm run dev
  ```

- **Construir para producción:**
  Crea una build optimizada para producción.

  ```bash
  npm run build
  ```

- **Iniciar en modo de producción:**
  Inicia el servidor con la build de producción.
  ```bash
  npm run start
  ```

## ✨ Trabajando con shadcn/ui

Para añadir nuevos componentes de `shadcn/ui` a nuestro proyecto, **no los instales manualmente**. Usa la CLI oficial para asegurar que se configuren correctamente con nuestros estilos.

Por ejemplo, para añadir un componente de Alerta (`Alert`):

```bash
npx shadcn-ui@latest add alert
```
