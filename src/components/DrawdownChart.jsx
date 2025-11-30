import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";
import { format } from "date-fns";

export default function DrawdownChart({ data }) {
  const formatted = data.map(d => ({
    date: format(d.date, "yyyy-MM-dd"),
    dd: Number((d.dd * 100).toFixed(2)),
  }));

  return (
    <div className="card chart-card">
      <h3>Drawdown (in %)</h3>
      <div className="chart-area">
        <ResponsiveContainer>
          <AreaChart data={formatted}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" minTickGap={20} />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="dd" stroke="#ff4d4d" fill="#ffd6d6" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
