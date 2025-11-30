import React from "react";

export default function TrailingReturnsTable({ trailing }) {
  const fields = [
    "YTD",
    "1D",
    "1W",
    "1M",
    "3M",
    "6M",
    "1Y",
    "3Y",
    "SI",
    "DD",
    "MAXDD"
  ];

  return (
    <div className="card">
      <h2>Trailing Returns</h2>

      <table className="returns-table">
        <thead>
          <tr>
            {fields.map((f) => (
              <th key={f}>{f}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          <tr>
            {fields.map((f) => (
              <td key={f}>{trailing[f]}%</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
