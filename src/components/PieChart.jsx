import React, { useState } from "react";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const PieChart = ({
  title = "Category Distribution",
  data = [],
  colors = ["#08384F", "#087BB3", "#1D4ED8", "#4318FF"],
  height = 300,
  showLegend = true,
  showLabels = true,
}) => {
  // Default data if none provided - matching the SVG design
  const defaultData = [
    { name: "Category A", value: 40, color: colors[0] },
    { name: "Category B", value: 30, color: colors[1] },
    { name: "Category C", value: 20, color: colors[2] },
    { name: "Category D", value: 10, color: colors[3] },
  ];

  const chartData = data.length > 0 ? data : defaultData;

  // Custom tooltip component
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200">
          <p className="text-gray-800 text-sm font-medium">{data.name}</p>
          <p className="text-gray-600 text-sm">{data.value}%</p>
        </div>
      );
    }
    return null;
  };

  // Custom label component for inside labels
  const CustomLabel = ({
    percent,
    value,
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
  }) => {
    if (percent < 0.05) return null; // Don't show labels for very small slices

    // Calculate position within the slice
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize="12"
        fontWeight="600"
        fontFamily="Poppins"
      >
        {value}%
      </text>
    );
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 w-full h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="font-poppins text-base sm:text-lg font-semibold text-secondary">
          {title}
        </h3>
      </div>

      {/* Chart */}
      <div className="relative flex items-center justify-center flex-1 min-h-[250px] sm:min-h-[300px]">
        <style>{`
          .recharts-pie-sector {
            stroke: none !important;
            stroke-width: 0 !important;
            transition: all 0.2s ease !important;
            cursor: pointer !important;
          }
          .recharts-pie-sector:hover {
            filter: drop-shadow(0 0 12px #4318FF1F) brightness(1.08) !important;
          }
          .recharts-pie {
            stroke: none !important;
          }
        `}</style>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius="80%"
              innerRadius={0}
              dataKey="value"
              label={showLabels ? CustomLabel : false}
              labelLine={false}
              startAngle={90}
              endAngle={450}
              stroke="none"
              strokeWidth={0}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  style={{
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.filter =
                      "drop-shadow(0 0 0 #4318FF1F) brightness(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.filter = "none";
                  }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      {showLegend && (
        <div className="mt-6">
          {/* First row - first two items */}
          <div className="flex justify-center gap-6 mb-3">
            {chartData.slice(0, 2).map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: item.color }}
                />
                <span
                  className="text-sm font-medium font-poppins"
                  style={{ color: "#8D9092" }}
                >
                  {item.name}
                </span>
              </div>
            ))}
          </div>
          {/* Second row - third item centered */}
          {chartData.length > 2 && (
            <div className="flex justify-center">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: chartData[2].color }}
                />
                <span
                  className="text-sm font-medium font-poppins"
                  style={{ color: "#8D9092" }}
                >
                  {chartData[2].name}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PieChart;
