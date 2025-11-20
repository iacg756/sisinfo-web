import React from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "../hooks/useCheckout";

interface OrderSummaryProps {
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    onPlaceOrder: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ 
    items, 
    subtotal, 
    deliveryFee, 
    total, 
    onPlaceOrder 
}) => {
    return (
        <div className="bg-card text-card-foreground rounded-xl border shadow-sm p-6 sticky top-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Resumen de la orden</h3>
                <button className="text-xs text-muted-foreground hover:underline">Editar carrito</button>
            </div>

            <div className="mb-4">
                <p className="font-bold text-sm mb-2">Pedido #{Math.floor(Math.random() * 1000)}</p>
                <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
                    {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">X{item.qty} {item.name}</span>
                            <span className="font-medium">Bs. {(item.price * item.qty).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Separator className="my-4" />

            <div className="text-sm text-primary hover:underline cursor-pointer mb-4 flex items-center gap-1">
                🏷️ Agregar cupón de descuento
            </div>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm mb-6">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{subtotal.toFixed(2)} Bs.</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span>{deliveryFee > 0 ? `${deliveryFee.toFixed(2)} Bs.` : 'Gratis'}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Impuestos</span>
                    <span>0 Bs.</span>
                </div>
            </div>

            <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-bold">Total</span>
                <span className="text-xl font-bold">{total.toFixed(2)} Bs.</span>
            </div>

            <Button 
                className="w-full bg-red-600 hover:bg-red-700 text-white text-lg py-6"
                onClick={onPlaceOrder}
            >
                Realizar pedido
            </Button>
        </div>
    );
};