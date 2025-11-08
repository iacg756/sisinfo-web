import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge"

import {
  Table, TableBody, TableCaption,TableCell, TableHead,TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"

export default function ProductsPage() {
  return (
    <div className="p-6 space-y-6">

      <div className="flex flex-wrap gap-3">
        <div className="space-y-1">
          <Label>Categoría</Label>
          <Select>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Selecciona" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ropa">Ropa</SelectItem>
              <SelectItem value="hogar">Hogar</SelectItem>
              <SelectItem value="electronica">Electrónica</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <Label>Disponibilidad</Label>
          <Select>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Selecciona" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="disponible">Disponible</SelectItem>
              <SelectItem value="agotado">Agotado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <Label>Búsqueda</Label>
          <Input placeholder="Buscar por nombre" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Productos</h1>

        <Dialog>
          <DialogTrigger asChild>
            <Button>Agregar producto</Button>
          </DialogTrigger>
          <DialogContent className="bg-white/95 backdrop-blur-none">
            <DialogHeader>
              <DialogTitle>Agregar nuevo producto</DialogTitle>
            </DialogHeader>

            <div className="space-y-3 mt-2">
              <div className="space-y-1">
                <Label>Nombre</Label>
                <Input placeholder="Nombre del producto" />
              </div>
              <div className="space-y-1">
                <Label>Descripción</Label>
                <Textarea placeholder="Breve descripción" />
              </div>
              <div className="space-y-1">
                <Label>Precio</Label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div className="space-y-1">
                <Label>Categoría</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ropa">Ropa</SelectItem>
                    <SelectItem value="hogar">Hogar</SelectItem>
                    <SelectItem value="electronica">Electrónica</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter className="mt-3">
              <Button>Guardar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Foto</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>

          <TableRow>
            <TableCell>Producto 1</TableCell>
            <TableCell>
              <div className="w-12 h-12 rounded-md bg-muted" />
            </TableCell>
            <TableCell>Bs. 120.00</TableCell>
            <TableCell>Breve descripción del producto.</TableCell>
            <TableCell>Ropa</TableCell>
            <TableCell><Badge>Disponible</Badge></TableCell>
            <TableCell className="text-right">
              <div className="inline-flex gap-2">
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">Editar</Button>
                  </DialogTrigger>
                  <DialogContent className="bg-white/95 backdrop-blur-none">
                    <DialogHeader>
                      <DialogTitle>Editar producto</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-3 mt-2">
                      <div className="space-y-1">
                        <Label>Nombre</Label>
                        <Input placeholder="Producto 1" />
                      </div>
                      <div className="space-y-1">
                        <Label>Descripción</Label>
                        <Textarea placeholder="Breve descripción del producto." />
                      </div>
                      <div className="space-y-1">
                        <Label>Precio</Label>
                        <Input type="number" placeholder="120.00" />
                      </div>
                      <div className="space-y-1">
                        <Label>Categoría</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Ropa" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ropa">Ropa</SelectItem>
                            <SelectItem value="hogar">Hogar</SelectItem>
                            <SelectItem value="electronica">Electrónica</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <DialogFooter className="mt-3">
                      <Button>Guardar cambios</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm">Eliminar</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta acción eliminará el producto de forma permanente.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction>Eliminar</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell>Producto 2</TableCell>
            <TableCell>
              <div className="w-12 h-12 rounded-md bg-muted" />
            </TableCell>
            <TableCell>Bs. 80.00</TableCell>
            <TableCell>Otro producto de ejemplo.</TableCell>
            <TableCell>Hogar</TableCell>
            <TableCell><Badge variant="secondary">Agotado</Badge></TableCell>
            <TableCell className="text-right">
              <div className="inline-flex gap-2">

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">Editar</Button>
                  </DialogTrigger>
                  <DialogContent className="bg-white/95 backdrop-blur-none">
                    <DialogHeader>
                      <DialogTitle>Editar producto</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-3 mt-2">
                      <div className="space-y-1">
                        <Label>Nombre</Label>
                        <Input placeholder="Producto 2" />
                      </div>
                      <div className="space-y-1">
                        <Label>Descripción</Label>
                        <Textarea placeholder="Otro producto de ejemplo." />
                      </div>
                      <div className="space-y-1">
                        <Label>Precio</Label>
                        <Input type="number" placeholder="80.00" />
                      </div>
                      <div className="space-y-1">
                        <Label>Categoría</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Hogar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ropa">Ropa</SelectItem>
                            <SelectItem value="hogar">Hogar</SelectItem>
                            <SelectItem value="electronica">Electrónica</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <DialogFooter className="mt-3">
                      <Button>Guardar cambios</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm">Eliminar</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta acción eliminará el producto de forma permanente.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction>Eliminar</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}