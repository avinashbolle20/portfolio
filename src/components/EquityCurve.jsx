import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { format } from "date-fns";

export default function EquityCurve({ data }) {
  const formatted = data.map(d => ({
    date: format(d.date, "yyyy-MM-dd"),
    nav: d.nav
  }));

  return (
    <div className="card chart-card">
      <h3>Equity Curve</h3>
      <div className="chart-area">
        <ResponsiveContainer>
          <LineChart data={formatted}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" minTickGap={20} />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="nav" stroke="#0b8043" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
