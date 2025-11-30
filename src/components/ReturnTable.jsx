import React from "react";

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function ReturnTable({ monthlyReturns }) {
  return (
    <div className="card">
      <h3>Monthly Returns</h3>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Year</th>
              {months.map(m => <th key={m}>{m}</th>)}
            </tr>
          </thead>

          <tbody>
            {monthlyReturns.map(row => (
              <tr key={row.year}>
                <td className="year-col">{row.year}</td>
                {row.months.map((v, i) => (
                  <td
                    key={i}
                    className={v > 0 ? "p" : v < 0 ? "n" : ""}
                  >
                    {v === null ? "-" : v + "%"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
