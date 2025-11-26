export interface CreatePedidoDto {
    tipo_entrega: 'domicilio' | 'retiro_tienda';
    metodo_pago: string; // 'contra_entrega' | 'pago_local' | 'efectivo' | 'qr' - Backend validation allows string but enum suggests specific values. Frontend uses 'efectivo'/'qr' which might need mapping if backend is strict.
    // Backend DTO says: @IsEnum(['contra_entrega', 'pago_local'])
    // Frontend CheckoutForm uses: 'efectivo' | 'qr'
    // I need to map frontend values to backend values in useCheckout or usePedido.
    zona_id?: number;
    direccion_envio?: string;
    codigo_cupon?: string;
    fecha_entrega_programada?: Date;
}
