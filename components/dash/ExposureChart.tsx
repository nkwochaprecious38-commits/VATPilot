"use client";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
export function ExposureChart({ data }: { data: { code: string; pct: number; status: string }[] }) {
  const color = (s: string) => (s === "exceeded" ? "#DC2626" : s === "approaching" ? "#D97706" : "#2A4FD0");
  return (
    <div className="h-64 w-full"><ResponsiveContainer><BarChart data={data.map((d) => ({ ...d, pct: Math.round(d.pct * 100) }))} margin={{ left: -10, right: 8, top: 8 }}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E3E7F0" /><XAxis dataKey="code" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} unit="%" />
      <Tooltip formatter={(v: number) => [`${v}% of threshold`, "Progress"]} cursor={{ fill: "#F1F4F9" }} />
      <Bar dataKey="pct" radius={[6, 6, 0, 0]}>{data.map((d) => <Cell key={d.code} fill={color(d.status)} />)}</Bar></BarChart></ResponsiveContainer></div>
  );
}
