"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface TokenData {
    name: string;
    value: number;
}

interface TokenDistributionChartProps {
    data: TokenData[];
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

export default function TokenDistributionChart({ data }: TokenDistributionChartProps) {
    if (!data || data.length === 0) {
        return <div className="text-center text-gray-500 h-[300px] flex items-center justify-center">No token data available.</div>;
    }

    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{
                        backgroundColor: '#333',
                        borderColor: '#555',
                    }}
                />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
    );
}
