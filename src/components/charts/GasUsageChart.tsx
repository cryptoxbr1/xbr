"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface GasChartData {
  month: string;
  gasSpent: number; // in Ether
}

interface GasUsageChartProps {
  data: GasChartData[];
}

export default function GasUsageChart({ data }: GasUsageChartProps) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
        <XAxis dataKey="month" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" tickFormatter={(value) => `${Number(value).toFixed(4)}`} />
        <Tooltip
          contentStyle={{ backgroundColor: '#374151', border: 'none', borderRadius: '0.5rem' }}
          labelStyle={{ color: '#e5e7eb' }}
          formatter={(value: number) => [`${value.toFixed(6)} ETH`, "Gas Spent"]}
        />
        <Legend />
        <Bar dataKey="gasSpent" fill="#3b82f6" name="Gas Spent (ETH)" />
      </BarChart>
    </ResponsiveContainer>
  );
}
