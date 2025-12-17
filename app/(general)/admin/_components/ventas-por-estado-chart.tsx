"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, PieLabelRenderProps } from 'recharts';

interface VentasPorEstadoChartProps {
  data: Record<string, number>;
}

const COLORS = {
  completada: '#22c55e', // green-500
  cancelado: '#ef4444', // red-500
};

const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: PieLabelRenderProps) => {
    // Ensure midAngle is a number before using it in calculations
    if (midAngle === undefined) return null;

    const radius = (innerRadius || 0) + ((outerRadius || 0) - (innerRadius || 0)) * 0.5;
    const x = (cx || 0) + radius * Math.cos(-midAngle * RADIAN);
    const y = (cy || 0) + radius * Math.sin(-midAngle * RADIAN);

    return (
        <text x={x} y={y} fill="white" textAnchor={x > (cx || 0) ? 'start' : 'end'} dominantBaseline="central">
            {`${((percent || 0) * 100).toFixed(0)}%`}
        </text>
    );
};

export function VentasPorEstadoChart({ data }: VentasPorEstadoChartProps) {
  const chartData = Object.entries(data).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }));

  return (
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS] || '#8884d8'} />
              ))}
            </Pie>
            <Tooltip formatter={(value, name) => [value, name]} />
            <Legend iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
  );
}
