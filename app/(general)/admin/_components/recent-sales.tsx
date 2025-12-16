import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { ReporteDetalle } from "@/types"
import { Badge } from "@/components/ui/badge"

interface LowStockProductsProps {
  products: ReporteDetalle[];
}

export function LowStockProducts({ products }: LowStockProductsProps) {
  return (
    <div className="space-y-8">
      {products.map((product) => (
        <div className="flex items-center" key={product.id}>
          <Avatar className="h-9 w-9">
            <AvatarFallback>{product.nombre.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{product.nombre}</p>
            <p className="text-sm text-muted-foreground">
              {product.codigo}
            </p>
          </div>
          <div className="ml-auto font-medium">
            <Badge variant={product.stock_actual === 0 ? "destructive" : "outline"}>
              {product.stock_actual} en stock
            </Badge>
          </div>
        </div>
      ))}
    </div>
  )
}
