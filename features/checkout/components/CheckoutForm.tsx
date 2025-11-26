import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ZonaGeografica } from "@/types";

interface CheckoutFormProps {
    formData: any;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> | { target: { name: string; value: any } }) => void;
    zonas: ZonaGeografica[];
    errors: Record<string, string>;
    calculatedDistance?: number | null;
    deliveryFee?: number;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ formData, onChange, zonas, errors, calculatedDistance, deliveryFee }) => {

    const handleSelectChange = (name: string, value: string) => {
        onChange({ target: { name, value } });
    };

    return (
        <div className="space-y-8 bg-card p-6 rounded-xl shadow-sm border">

            {/* Sección: A donde */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                    Detalles de Entrega
                </h3>
                <div className="space-y-4">

                    {/* Display calculated distance info instead of dropdown */}
                    <div className="p-4 bg-accent/20 rounded-lg border border-dashed">
                        <Label className="mb-2 block">Costo de Envío</Label>
                        {calculatedDistance !== undefined && calculatedDistance !== null ? (
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">
                                    Distancia a la tienda: <span className="font-medium text-foreground">{calculatedDistance.toFixed(2)} km</span>
                                </p>
                                {deliveryFee !== undefined && deliveryFee > 0 ? (
                                    <p className="text-lg font-bold text-primary">
                                        {deliveryFee.toFixed(2)} Bs.
                                    </p>
                                ) : (
                                    <p className="text-sm text-red-500 font-medium">
                                        Fuera del área de cobertura o calculando...
                                    </p>
                                )}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                Selecciona tu ubicación en el mapa para calcular el costo de envío.
                            </p>
                        )}
                        {errors.zona_id && <p className="text-red-500 text-xs mt-1">{errors.zona_id}</p>}
                    </div>

                    <div>
                        <Label htmlFor="address">Dirección exacta</Label>
                        <Input
                            id="address"
                            name="address"
                            placeholder="Calle, número de casa"
                            value={formData.address}
                            onChange={onChange}
                            className={errors.address ? "border-red-500" : ""}
                        />
                        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                    </div>
                    <div>
                        <Label htmlFor="instructions">Instrucciones de referencia</Label>
                        <Input
                            id="instructions"
                            name="instructions"
                            placeholder="Ej: Portón negro, al lado de la tienda..."
                            value={formData.instructions}
                            onChange={onChange}
                        />
                    </div>
                    <div>
                        <Label htmlFor="phone">Teléfono de contacto</Label>
                        <Input
                            id="phone"
                            name="phone"
                            placeholder="Celular para coordinar la entrega"
                            value={formData.phone}
                            onChange={onChange}
                            className={errors.phone ? "border-red-500" : ""}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                </div>
            </div>

            {/* Sección: Método de pago - REMOVED as per request, defaults to Cash */}
            {/* 
            <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                    Método de Pago
                </h3>
                <div className="space-y-4">
                    <RadioGroup
                        defaultValue="efectivo"
                        value={formData.paymentMethod}
                        onValueChange={(value) => handleSelectChange("paymentMethod", value)}
                    >
                        <div className="flex items-center space-x-2 border p-3 rounded-lg hover:bg-accent cursor-pointer">
                            <RadioGroupItem value="efectivo" id="efectivo" />
                            <Label htmlFor="efectivo" className="cursor-pointer flex-1">Efectivo contra entrega</Label>
                        </div>
                        <div className="flex items-center space-x-2 border p-3 rounded-lg hover:bg-accent cursor-pointer">
                            <RadioGroupItem value="qr" id="qr" />
                            <Label htmlFor="qr" className="cursor-pointer flex-1">QR contra entrega</Label>
                        </div>
                    </RadioGroup>

                    {formData.paymentMethod === 'efectivo' && (
                        <div className="pl-6 border-l-2 border-primary/20 ml-2">
                            <Label htmlFor="changeAmount">¿Necesitas cambio?</Label>
                            <Input
                                id="changeAmount"
                                name="changeAmount"
                                placeholder="Ej: Pagaré con 100 Bs"
                                value={formData.changeAmount}
                                onChange={onChange}
                                className="mt-1.5"
                            />
                        </div>
                    )}

                    <div>
                        <Label htmlFor="invoiceNit">Datos para factura (Opcional)</Label>
                        <Input
                            id="invoiceNit"
                            name="invoiceNit"
                            placeholder="NIT / Razón Social"
                            value={formData.invoiceNit}
                            onChange={onChange}
                            className="mt-1.5"
                        />
                    </div>
                </div>
            </div> 
            */}

            {/* Sección: Recibir la orden */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                    Horario de Entrega
                </h3>

                <RadioGroup
                    defaultValue="now"
                    value={formData.deliveryTime}
                    onValueChange={(value) => handleSelectChange("deliveryTime", value)}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                    <div className={`flex items-center space-x-2 border p-4 rounded-lg cursor-pointer transition-all ${formData.deliveryTime === 'now' ? 'border-primary bg-primary/5' : 'hover:bg-accent'}`}>
                        <RadioGroupItem value="now" id="now" />
                        <Label htmlFor="now" className="cursor-pointer font-medium">Lo antes posible</Label>
                    </div>
                    <div className={`flex items-center space-x-2 border p-4 rounded-lg cursor-pointer transition-all ${formData.deliveryTime === 'schedule' ? 'border-primary bg-primary/5' : 'hover:bg-accent'}`}>
                        <RadioGroupItem value="schedule" id="schedule" />
                        <Label htmlFor="schedule" className="cursor-pointer font-medium">Programar entrega</Label>
                    </div>
                </RadioGroup>

                {formData.deliveryTime === 'schedule' && (
                    <div className="grid grid-cols-2 gap-4 mt-2 p-4 bg-accent/20 rounded-lg border border-dashed">
                        <div>
                            <Label htmlFor="scheduleDate">Fecha</Label>
                            <Input type="date" id="scheduleDate" name="scheduleDate" onChange={onChange} className="bg-white mt-1.5" />
                        </div>
                        <div>
                            <Label htmlFor="scheduleTime">Hora</Label>
                            <Input type="time" id="scheduleTime" name="scheduleTime" onChange={onChange} className="bg-white mt-1.5" />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};