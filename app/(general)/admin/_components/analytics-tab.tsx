"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { name: "Lun", visitas: 400, ventas: 240 },
  { name: "Mar", visitas: 300, ventas: 139 },
  { name: "Mie", visitas: 200, ventas: 980 },
  { name: "Jue", visitas: 278, ventas: 390 },
  { name: "Vie", visitas: 189, ventas: 480 },
  { name: "Sab", visitas: 239, ventas: 380 },
  { name: "Dom", visitas: 349, ventas: 430 },
]

export function AnalyticsTab() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Tráfico vs Ventas (Últimos 7 días)</CardTitle>
          <CardDescription>
            Comparativa de visitas al sitio frente a ventas realizadas.
          </CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
              <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="visitas" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="ventas" stroke="#82ca9d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card className="col-span-3">
        <CardHeader>
          <CardTitle>Métricas Clave</CardTitle>
          <CardDescription>Indicadores de rendimiento.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className="flex items-center">
                <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Tasa de Conversión</p>
                    <p className="text-sm text-muted-foreground">Promedio semanal</p>
                </div>
                <div className="ml-auto font-bold text-xl text-green-500">3.2%</div>
            </div>
             <div className="flex items-center">
                <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Ticket Promedio</p>
                    <p className="text-sm text-muted-foreground">Valor medio de compra</p>
                </div>
                <div className="ml-auto font-bold text-xl">$45.00</div>
            </div>
             <div className="flex items-center">
                <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Tiempo en Sitio</p>
                    <p className="text-sm text-muted-foreground">Promedio por sesión</p>
                </div>
                <div className="ml-auto font-bold text-xl">4m 12s</div>
            </div>
             <div className="flex items-center">
                <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Rebote</p>
                    <p className="text-sm text-muted-foreground">Usuarios que salen sin interactuar</p>
                </div>
                <div className="ml-auto font-bold text-xl text-red-400">42%</div>
            </div>
        </CardContent>
      </Card>
    </div>
  )
}
