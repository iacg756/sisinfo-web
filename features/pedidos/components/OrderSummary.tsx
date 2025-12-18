import React from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export interface OrderSummaryItem {
    id: string;
    name: string;
    qty: number;
    price: number;
}

interface OrderSummaryProps {
    items: OrderSummaryItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    onPlaceOrder: () => void;
    discount?: number;
    couponCode?: string;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
    items,
    subtotal,
    deliveryFee,
    total,
    onPlaceOrder,
    discount,
    couponCode
}) => {
    return (
        <div className="bg-card text-card-foreground rounded-xl border shadow-sm p-6 sticky top-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Resumen de la orden</h3>
            </div>

            <div className="mb-4">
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

            <div className="space-y-2 text-sm mb-6">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{subtotal.toFixed(2)} Bs.</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Envío</span>
                    <span>{deliveryFee > 0 ? `${deliveryFee.toFixed(2)} Bs.` : '-'}</span>
                </div>
                {discount !== undefined && discount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                        <span>Descuento {couponCode ? `(${couponCode})` : ''}</span>
                        <span>- {Number(discount).toFixed(2)} Bs.</span>
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-bold">Total</span>
                <span className="text-xl font-bold">{total.toFixed(2)} Bs.</span>
            </div>

            <Button
                className="w-full text-white text-lg py-6"
                onClick={onPlaceOrder}
            >
                Realizar pedido
            </Button>
        </div >
    );
};