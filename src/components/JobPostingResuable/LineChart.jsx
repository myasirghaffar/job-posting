import React, { useState } from "react";
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
  Rectangle,
} from "recharts";


const LineChart = ({
  title = "Revenue Overview",
  data = [],
  dataKey = "value",
  dataLabel = "Series1",
  color = "#4F46E5", // Blue color from snapshot
  dotColor = "#292D30",
  xAxisKey = "month",
  height = 400,
  showTooltip = true,
  showDropdown = true,
  dropdownOptions = null,
  onDropdownChange = null,
  highlightMonth = "Jul", // Month to highlight
  highlightValue = "$7.5", // Value to show in tooltip
  currency = "$",
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(
    dropdownOptions?.[0] || { label: "Year", value: "year" }
  );

  // Default data matching the snapshot (English month abbreviations)
  const defaultData = [
    { month: "JAN", value: 7 },
    { month: "FEB", value: 5 },
    { month: "MAR", value: 8 },
    { month: "APR", value: 5 },
    { month: "MAY", value: 6 },
    { month: "JUN", value: 4.5 },
    { month: "JUL", value: 7.5 },
    { month: "AUG", value: 4 },
    { month: "SEP", value: 7.5 },
    { month: "OCT", value: 6 },
    { month: "NOV", value: 5 },
    { month: "DEC", value: 4.5 },
  ];

  const chartData = data.length > 0 ? data : defaultData;

  // Custom tooltip component for highlighted month
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const currentValue = payload[0].value;
      const isAboveAverage = currentValue > averageRevenue;
      const isHighlightMonth = label === highlightMonth;

      if (isHighlightMonth) {
        return (
          <div
            className="bg-black text-white mt-1 px-4 py-3 rounded-lg text-sm font-bold shadow-lg"
            style={{
              marginLeft: `clamp(-50px, calc(-40px + (100vw - 1440px) * 0.03), -30px)`,
              transform: "translateX(-50%)",
            }}
          >
            {highlightValue}
          </div>
        );
      }
    }
    return null;
  };

  // Calculate average revenue to determine which months to highlight
  const calculateAverageRevenue = () => {
    const totalRevenue = chartData.reduce(
      (sum, item) => sum + item[dataKey],
      0
    );
    return totalRevenue / chartData.length;
  };

  // Find months above average revenue
  const getAboveAverageMonths = () => {
    const average = calculateAverageRevenue();
    return chartData
      .map((item, index) => ({
        ...item,
        index,
        isAboveAverage: item[dataKey] > average,
      }))
      .filter((item) => item.isAboveAverage);
  };

  const averageRevenue = calculateAverageRevenue();
  const aboveAverageMonths = getAboveAverageMonths();
  const highlightIndex = chartData.findIndex(
    (item) => item[xAxisKey] === highlightMonth
  );

  // Debug: Log the highlight index
  console.log("Highlight Month:", highlightMonth);
  console.log("Highlight Index:", highlightIndex);
  console.log("Chart Data:", chartData);

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 w-full relative">
      {/* Chart background overlay for subtle gray background */}
      <div className="absolute inset-0 bg-gray-50 rounded-xl opacity-20 pointer-events-none"></div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        {/* Title and Legend */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
          <h3 className="font-poppins text-base sm:text-lg font-semibold text-secondary">
            {title}
          </h3>
          {/* Legend */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 rounded-sm"></div>
            <span className="font-poppins text-sm text-gray-700">
              {dataLabel}
            </span>
          </div>
        </div>

        {/* Dropdown */}
        {showDropdown && dropdownOptions && (
          <div className="relative">
            <button
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-white border border-gray-300 rounded-full font-poppins text-sm text-gray-500 hover:border-gray-400 transition-colors"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              type="button"
            >
              <span>{selectedOption.label}</span>
              <svg
                className="w-4 h-4 text-gray-400"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                {dropdownOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-gray-50 font-poppins ${
                      selectedOption.value === option.value
                        ? "font-medium text-blue-600 bg-blue-50"
                        : "text-gray-700"
                    }`}
                    onClick={() => {
                      setSelectedOption(option);
                      setDropdownOpen(false);
                      onDropdownChange?.(option);
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={height}>
        <RechartsLineChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 30,
            bottom: 20,
          }}
        >
          {/* Y-axis */}
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#A0A0A0",
              fontSize: 12,
              fontFamily: "Poppins",
              fontWeight: 500,
            }}
            width={30}
            domain={[0, 12]}
            ticks={[0, 2, 4, 6, 8, 10, 12]}
            tickFormatter={(value) => value.toString()}
            tickMargin={2}
            allowDecimals={false}
            interval={0}
            type="number"
          />

          {/* Grid lines - 7 horizontal lines for each Y-axis value */}
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#E5E7EB"
            vertical={false}
            horizontal={true}
            strokeWidth={1}
          />

          {/* Tooltip */}
          {showTooltip && (
            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: "#4F46E5",
                strokeWidth: 1,
                strokeDasharray: "3 3",
              }}
              allowEscapeViewBox={{ x: false, y: false }}
            />
          )}

          {/* X-axis */}
          <XAxis
            dataKey={xAxisKey}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#A0A0A0",
              fontSize: 12,
              fontFamily: "Poppins",
              fontWeight: 500,
            }}
            padding={{ left: 10, right: 10 }}
          />

          {/* Highlight Areas for Above Average Months */}
          {aboveAverageMonths.map((month) => (
            <ReferenceArea
              key={`highlight-${month[xAxisKey]}`}
              x1={month.index - 0.4}
              x2={month.index + 0.4}
              fill="url(#aboveAverageGradient)"
              fillOpacity={0.4}
            />
          ))}

          {/* Gradient Definitions */}
          <defs>
            <linearGradient
              id="aboveAverageGradient"
              x1="0"
              y1="1"
              x2="0"
              y2="0"
            >
              <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity={0.2} />
            </linearGradient>
            <linearGradient id="verticalGradient" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity={0.2} />
            </linearGradient>
          </defs>

          {/* Line */}
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={3}
            dot={false}
            activeDot={{
              r: 6,
              stroke: "#ffffff",
              strokeWidth: 3,
              fill: dotColor,
            }}
            connectNulls={false}
          />
        </RechartsLineChart>
      </ResponsiveContainer>

      {/* Vertical Bar Overlay for July */}
      {highlightIndex !== -1 && (
        <div
          className="absolute top-60 bottom-20 w-8 rounded-xl"
          style={{
            left: `calc(${((highlightIndex + 0.7) / 12) * 100}% - 0px)`,
            transform: "translateX(-50%)",
            background:
              "linear-gradient(180deg, rgba(252, 252, 253, 0) 0%, rgba(52, 179, 241, 0.13) 100%)",
          }}
        />
      )}
    </div>
  );
};

export default LineChart;
