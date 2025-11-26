import { Bell, Package, UserPlus, AlertTriangle, CheckCircle2 } from "lucide-react"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const notifications = [
    {
        title: "Nuevo usuario registrado",
        description: "Juan Pérez se ha unido a la plataforma.",
        time: "Hace 2 min",
        icon: UserPlus,
        color: "text-blue-500",
    },
    {
        title: "Pedido #3492 Entregado",
        description: "El pedido ha sido marcado como entregado por el repartidor.",
        time: "Hace 15 min",
        icon: CheckCircle2,
        color: "text-green-500",
    },
    {
        title: "Stock Bajo: Coca Cola 3L",
        description: "Quedan menos de 10 unidades en el inventario.",
        time: "Hace 1 hora",
        icon: AlertTriangle,
        color: "text-yellow-500",
    },
    {
        title: "Nuevo Pedido Recibido",
        description: "Pedido #3493 por valor de $150.00.",
        time: "Hace 2 horas",
        icon: Package,
        color: "text-purple-500",
    },
    {
        title: "Actualización del Sistema",
        description: "Se ha programado un mantenimiento para esta noche.",
        time: "Hace 5 horas",
        icon: Bell,
        color: "text-gray-500",
    },
]

export function NotificationsTab() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Notificaciones Recientes</CardTitle>
                <CardDescription>Actividad reciente del sistema y alertas.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-8">
                    {notifications.map((notification, index) => (
                        <div key={index} className="flex items-start">
                            <div className={`mt-1 p-2 rounded-full bg-muted ${notification.color} bg-opacity-10`}>
                                <notification.icon className={`h-5 w-5 ${notification.color}`} />
                            </div>
                            <div className="ml-4 space-y-1">
                                <p className="text-sm font-medium leading-none">{notification.title}</p>
                                <p className="text-sm text-muted-foreground">{notification.description}</p>
                            </div>
                            <div className="ml-auto font-medium text-xs text-muted-foreground">
                                {notification.time}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
