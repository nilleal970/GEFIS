'use client';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function ExpenseChart({ transactions }: { transactions: any[] }) {
  const data = transactions
    .filter((tx) => tx.type === 'EXPENSE')
    .reduce((acc, tx) => {
      const existing = acc.find((item: any) => item.name === tx.description);
      if (existing) {
        existing.value += parseFloat(tx.amount);
      } else {
        acc.push({ name: tx.description, value: parseFloat(tx.amount) });
      }
      return acc;
    }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
            {data.map((entry: any, index: number) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
