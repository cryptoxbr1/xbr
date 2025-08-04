"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface HolderChartData {
  name: string;
  quantity: number;
}

interface HolderDistributionChartProps {
  data: HolderChartData[];
}

export default function HolderDistributionChart({ data }: HolderDistributionChartProps) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
        <XAxis type="number" stroke="#9ca3af" />
        <YAxis type="category" dataKey="name" stroke="#9ca3af" width={80} />
        <Tooltip
          contentStyle={{ backgroundColor: '#374151', border: 'none', borderRadius: '0.5rem' }}
          labelStyle={{ color: '#e5e7eb' }}
          formatter={(value: number) => [value.toLocaleString(), "Quantity"]}
        />
        <Legend />
        <Bar dataKey="quantity" fill="#3b82f6" name="Token Quantity" />
      </BarChart>
    </ResponsiveContainer>
  );
}
