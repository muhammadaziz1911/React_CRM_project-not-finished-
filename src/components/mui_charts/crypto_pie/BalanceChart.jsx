import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const data = [
  { name: "Bitcoin", value: 16213.20, color: "#6C63FF" },
  { name: "Ethereum", value: 9626.80, color: "#00C49F" },
  { name: "US Dollars", value: 10076.81, color: "#FF9F40" },
];

export default function BalanceChart() {
  return (
    <div style={{ width: "100%" }}>
      <PieChart width={200} height={200}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          innerRadius={50}
          paddingAngle={3}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>

      {/* List */}
      <div style={{ width: "100%", marginTop: 20 }}>
        {data.map((item) => (
          <div
            key={item.name}
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              marginBottom: 8,
            }}
          >
            <span style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: item.color,
                  display: "inline-block",
                  marginRight: 8,
                }}
              />
              {item.name}
            </span>
            <span>${item.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
