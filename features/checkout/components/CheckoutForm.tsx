import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

interface CheckoutFormProps {
    formData: any;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ formData, onChange }) => {
    return (
        <div className="space-y-8">
            
            {/* Sección: A donde */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold">A donde:</h3>
                <div className="space-y-3">
                    <div>
                        <Input 
                            name="address" 
                            placeholder="Dirección escrita (Calle, número)" 
                            value={formData.address} 
                            onChange={onChange}
                            className="bg-white"
                        />
                    </div>
                    <div>
                        <Input 
                            name="instructions" 
                            placeholder="Instrucciones para el repartidor (Ej: Portón negro)" 
                            value={formData.instructions} 
                            onChange={onChange}
                            className="bg-white"
                        />
                    </div>
                    <div>
                        <Input 
                            name="phone" 
                            placeholder="Número de teléfono del cliente" 
                            value={formData.phone} 
                            onChange={onChange}
                            className="bg-white"
                        />
                    </div>
                </div>
            </div>

            {/* Sección: Método de pago */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold">Método de pago:</h3>
                <div className="space-y-3">
                    <p className="text-sm font-medium">Efectivo</p>
                    <Input 
                        name="changeAmount" 
                        placeholder="¿Necesitas cambio? (Ej: De 100 Bs)" 
                        value={formData.changeAmount} 
                        onChange={onChange}
                        className="bg-white"
                    />
                    <Input 
                        name="invoiceNit" 
                        placeholder="Número de NIT / Razón Social (Opcional)" 
                        value={formData.invoiceNit} 
                        onChange={onChange}
                        className="bg-white"
                    />
                </div>
            </div>

            {/* Sección: Recibir la orden */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold">Recibir la orden</h3>
                
                <div className="flex gap-6">
                    <div className="flex items-center space-x-2">
                        <input 
                            type="radio" 
                            id="now" 
                            name="deliveryTime" 
                            value="now"
                            checked={formData.deliveryTime === 'now'}
                            onChange={onChange}
                            className="h-4 w-4"
                        />
                        <Label htmlFor="now">Ahora mismo</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <input 
                            type="radio" 
                            id="schedule" 
                            name="deliveryTime" 
                            value="schedule"
                            checked={formData.deliveryTime === 'schedule'}
                            onChange={onChange}
                            className="h-4 w-4"
                        />
                        <Label htmlFor="schedule">Programar entrega</Label>
                    </div>
                </div>

                {formData.deliveryTime === 'schedule' && (
                    <div className="flex gap-2 mt-2">
                        <Input type="date" name="scheduleDate" onChange={onChange} className="bg-white" />
                        <Input type="time" name="scheduleTime" onChange={onChange} className="bg-white" />
                    </div>
                )}
            </div>
        </div>
    );
};