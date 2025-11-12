"use client";

import React, {useState, useMemo, useEffect} from 'react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {Search, Trash2, PlusCircle, MinusCircle} from 'lucide-react';
import {useProductos} from '@/features/admin/productos/hooks/useProductos';
import {Detalle_Venta_POS, Producto} from '@/types';
import {useDebounce} from '@/hooks/use-debounce';
import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover';
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from '@/components/ui/command';

// Mock type for cart item since Detalle_Venta_POS requires nested objects
interface CartItem {
    producto: Producto;
    cantidad: number;
    precioUnitarioCongelado: number;
}

export default function PosPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [receivedAmount, setReceivedAmount] = useState<number | string>('');
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    const {productos, fetchProductos} = useProductos();

    useEffect(() => {
        fetchProductos({
            page: 1,
            limit: 10,
            search: debouncedSearchTerm,
            searchFields: ['nombre', 'codigoBarras'],
        });
    }, [debouncedSearchTerm, fetchProductos]);

    const subtotal = useMemo(() => {
        return cart.reduce(
            (acc, item) => acc + item.precioUnitarioCongelado * item.cantidad,
            0
        );
    }, [cart]);

    const tax = useMemo(() => {
        // Assuming a 0% tax for now as per plan
        return subtotal * 0.0;
    }, [subtotal]);

    const total = useMemo(() => {
        return subtotal + tax;
    }, [subtotal, tax]);

    const change = useMemo(() => {
        const received = typeof receivedAmount === 'number' ? receivedAmount : parseFloat(String(receivedAmount));
        if (isNaN(received) || received < total) {
            return 0;
        }
        return received - total;
    }, [receivedAmount, total]);

    const addProductToCart = (product: Producto) => {
        const existingItem = cart.find(
            (item) => item.producto.id === product.id
        );

        if (existingItem) {
            updateQuantity(product.id, existingItem.cantidad + 1);
        } else {
            setCart([
                ...cart,
                {
                    producto: product,
                    cantidad: 1,
                    precioUnitarioCongelado: product.precio,
                },
            ]);
        }
    };

    const updateQuantity = (productId: number, newQuantity: number) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            setCart(
                cart.map((item) =>
                    item.producto.id === productId
                        ? {...item, cantidad: newQuantity}
                        : item
                )
            );
        }
    };

    const removeFromCart = (productId: number) => {
        setCart(cart.filter((item) => item.producto.id !== productId));
    };

    const handleCancelSale = () => {
        setCart([]);
        setReceivedAmount('');
    };

    const handleCompleteSale = () => {
        // TODO: Implement sale completion logic (e.g., API call)
        console.log("Venta completada:", {
            cart,
            subtotal,
            tax,
            total,
            receivedAmount,
            change
        })
        alert("Venta completada (revisar consola para detalles).");
        handleCancelSale();
    }

    return (
        <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Cart and Product Search */}
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Punto de Venta</CardTitle>
                        <div className="relative mt-4">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className="w-full justify-start">
                                        <Search className="mr-2 h-4 w-4"/>
                                        Buscar producto por nombre o código...
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="p-0 w-[500px]" align="start">
                                    <Command>
                                        <CommandInput
                                            placeholder="Buscar producto..."
                                            value={searchTerm}
                                            onValueChange={setSearchTerm}
                                        />
                                        <CommandList>
                                            <CommandEmpty>No se encontraron productos.</CommandEmpty>
                                            <CommandGroup>
                                                {productos.map((product) => (
                                                    <CommandItem
                                                        key={product.id}
                                                        onSelect={() => {
                                                            addProductToCart(product)
                                                        }}
                                                        value={product.nombre}
                                                    >
                                                        {product.nombre} {/*- ${product?.precio?.toFixed(2)}*/}
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        </CommandList>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Producto</TableHead>
                                    <TableHead className="w-[150px] text-center">Cantidad</TableHead>
                                    <TableHead className="text-right">Precio Unit.</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                    <TableHead className="w-[50px]"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cart.length > 0 ? (
                                    cart.map((item) => (
                                        <TableRow key={item.producto.id}>
                                            <TableCell>{item.producto.nombre}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button variant="ghost" size="icon"
                                                            onClick={() => updateQuantity(item.producto.id, item.cantidad - 1)}>
                                                        <MinusCircle className="h-4 w-4"/>
                                                    </Button>
                                                    <span>{item.cantidad}</span>
                                                    <Button variant="ghost" size="icon"
                                                            onClick={() => updateQuantity(item.producto.id, item.cantidad + 1)}>
                                                        <PlusCircle className="h-4 w-4"/>
                                                    </Button>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                ${item.precioUnitarioCongelado.toFixed(2)}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                ${(item.precioUnitarioCongelado * item.cantidad).toFixed(2)}
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeFromCart(item.producto.id)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-500"/>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center">
                                            El carrito está vacío
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* Right Column: Summary and Payment */}
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Resumen de la Venta</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Impuestos (0%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="space-y-2 pt-4">
                            <label htmlFor="received-amount">Monto Recibido</label>
                            <Input
                                id="received-amount"
                                type="number"
                                placeholder="0.00"
                                value={receivedAmount}
                                onChange={(e) => setReceivedAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                                min="0"
                            />
                        </div>
                        <div className="flex justify-between text-blue-600 font-bold">
                            <span>Cambio</span>
                            <span>${change.toFixed(2)}</span>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-2">
                        <Button className="w-full" onClick={handleCompleteSale} disabled={cart.length === 0}>
                            Completar Venta
                        </Button>
                        <Button variant="outline" className="w-full" onClick={handleCancelSale}>
                            Cancelar
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}