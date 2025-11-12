import type { Carrito_Compra, Detalle_Carrito, Producto } from '@/types';

// ===========================================
// MOCK DE DATOS INICIALES Y ESTRUCTURAS
// ===========================================

// Mock de Productos
const MOCK_PRODUCTS: Producto[] = [
    {
        id: 101, codigo: 'P001', nombre: 'Teclado Mecánico Ultra', descripcion: 'Switches táctiles, RGB, diseño 60%.', precio: 120.00, foto_url: 'https://placehold.co/64x64/2563EB/ffffff?text=P1', estado_disponibilidad: 'disponible', stock: 50, umbral_minimo: 5, categoria: {} as any
    },
    {
        id: 102, codigo: 'P002', nombre: 'Monitor Curvo 4K', descripcion: '32 pulgadas, 144Hz, HDR.', precio: 550.99, foto_url: 'https://placehold.co/64x64/F59E0B/ffffff?text=P2', estado_disponibilidad: 'disponible', stock: 10, umbral_minimo: 2, categoria: {} as any
    },
    {
        id: 103, codigo: 'P003', nombre: 'Mouse Inalámbrico Pro', descripcion: '8000 DPI, ultraligero.', precio: 45.50, foto_url: 'https://placehold.co/64x64/10B981/ffffff?text=P3', estado_disponibilidad: 'disponible', stock: 25, umbral_minimo: 10, categoria: {} as any
    },
];

// Mock de la cabecera del Carrito
const MOCK_CARRITO: Carrito_Compra = {
    id: 1,
    usuario: { id: 1, nombre: 'Usuario', email: 'usuario@ejemplo.com' } as any
};

// Mock de los Detalles del Carrito (Registros Iniciales)
let MOCK_DETALLES: Detalle_Carrito[] = [
    {
        id: 1, carrito: MOCK_CARRITO, cantidad: 1, producto: MOCK_PRODUCTS[0]
    },
    {
        id: 2, carrito: MOCK_CARRITO, cantidad: 3, producto: MOCK_PRODUCTS[2]
    },
];

let nextDetalleId = 3;

// Simulación de API - sin usar fetch
export const carritoService = {
    // Retraso simulado para imitar la latencia de la red
    simulateDelay: (ms = 500) => new Promise(resolve => setTimeout(resolve, ms)),

    // Obtener el carrito del usuario actual
    async getCarrito(): Promise<Carrito_Compra> {
        await this.simulateDelay(200);
        return MOCK_CARRITO;
    },

    // Obtener los detalles del carrito (Registros iniciales)
    async getDetallesCarrito(): Promise<Detalle_Carrito[]> {
        await this.simulateDelay(500);
        return MOCK_DETALLES;
    },

    // Agregar producto al carrito (Simulado)
    async agregarProducto(productoId: number, cantidad: number): Promise<Detalle_Carrito> {
        await this.simulateDelay(300);
        
        const producto = MOCK_PRODUCTS.find(p => p.id === productoId);
        if (!producto) throw new Error('Producto no encontrado');

        // Buscar si ya existe
        const existingDetalle = MOCK_DETALLES.find(d => d.producto.id === productoId);
        if (existingDetalle) {
            existingDetalle.cantidad += cantidad;
            return existingDetalle;
        }

        // Crear nuevo detalle
        const nuevoDetalle: Detalle_Carrito = {
            id: nextDetalleId++,
            carrito: MOCK_CARRITO,
            producto: producto,
            cantidad: cantidad,
        };

        MOCK_DETALLES.push(nuevoDetalle);
        return nuevoDetalle;
    },

    // Actualizar cantidad de un producto en el carrito (Simulado)
    async actualizarCantidad(detalleId: number, cantidad: number): Promise<Detalle_Carrito> {
        await this.simulateDelay(300);

        if (cantidad <= 0) {
            // En una aplicación real, se eliminaría o se lanzaría un error.
            // Para este mock, simularemos la eliminación si es 0, o un error si es negativo.
            if (cantidad < 0) throw new Error('La cantidad no puede ser negativa.');
            await this.eliminarProducto(detalleId);
            throw new Error('Detalle eliminado por cantidad cero.');
        }

        const detalleIndex = MOCK_DETALLES.findIndex(d => d.id === detalleId);
        if (detalleIndex === -1) throw new Error('Detalle de carrito no encontrado.');

        MOCK_DETALLES[detalleIndex].cantidad = cantidad;
        return MOCK_DETALLES[detalleIndex];
    },

    // Eliminar producto del carrito (Simulado)
    async eliminarProducto(detalleId: number): Promise<void> {
        await this.simulateDelay(300);
        const initialLength = MOCK_DETALLES.length;
        MOCK_DETALLES = MOCK_DETALLES.filter(detalle => detalle.id !== detalleId);
        if (MOCK_DETALLES.length === initialLength) {
            throw new Error('Detalle de carrito no encontrado para eliminar.');
        }
    },

    // Limpiar todo el carrito (Simulado)
    async limpiarCarrito(): Promise<void> {
        await this.simulateDelay(500);
        MOCK_DETALLES = [];
    },

    // Eliminar productos seleccionados del carrito (Simulado)
    async eliminarProductos(detalleIds: number[]): Promise<void> {
        await this.simulateDelay(400);
        MOCK_DETALLES = MOCK_DETALLES.filter(detalle => !detalleIds.includes(detalle.id));
    },
};