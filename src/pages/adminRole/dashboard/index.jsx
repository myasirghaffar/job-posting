import React, { useState } from "react";
import DashboardCardsContainer from "./features/dashboardCard";
import PieChart from "../../../components/PieChart";
import LineChart from "../../../components/JobPostingResuable/LineChart";
import TopUsers from "./features/TopUsers";
import { BellIcon, BellIcon2 } from "../../../assets/icons/icons";

const AdminDashboard = () => {
  // Sample data for the line chart (matching snapshot values)
  const myData = [
    { month: "JAN", revenue: 7 },
    { month: "FEB", revenue: 5 },
    { month: "MAR", revenue: 8 },
    { month: "APR", revenue: 5 },
    { month: "MAY", revenue: 6 },
    { month: "JUN", revenue: 4.5 },
    { month: "JUL", revenue: 7.5 },
    { month: "AUG", revenue: 4 },
    { month: "SEP", revenue: 7.5 },
    { month: "OCT", revenue: 6 },
    { month: "NOV", revenue: 5 },
    { month: "DEC", revenue: 4.5 },
  ];

  // Calculate revenue statistics from myData
  const calculateRevenueStats = () => {
    // Annual revenue (sum of all months)
    const annualRevenue = myData.reduce((sum, item) => sum + item.revenue, 0);

    // Monthly revenue (average of all months)
    const monthlyRevenue = Math.round(annualRevenue / myData.length);

    // Total debt (sum of all expenses)
    const totalDebt = myData.reduce((sum, item) => sum + item.expenses, 0);

    return {
      annual: annualRevenue,
      monthly: monthlyRevenue,
      debt: totalDebt,
    };
  };

  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Top Section with Full Width Content */}
        <div className="w-full">
          {/* Main Content - Full Width */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            {/* Welcome Card */}
            <div className="rounded-[1.5rem]">
              <DashboardCardsContainer />
            </div>

            {/* Charts Section - 70/30 Split */}
            <div className="grid grid-cols-1 lg:grid-cols-[7fr_3fr] gap-3 sm:gap-4 md:gap-6">
              {/* Left Section - Line Chart (70%) */}
              <div className="w-full">
                <LineChart
                  title="Revenue Overview"
                  data={myData}
                  dataKey="revenue"
                  dataLabel="Series1"
                  color="#4F46E5"
                  height={400}
                  highlightMonth="JUL"
                  highlightValue="$7.5"
                  currency="$"
                  dropdownOptions={[
                    { label: "Year", value: "year" },
                    { label: "2025", value: "2025" },
                    { label: "2024", value: "2024" },
                    { label: "2023", value: "2023" },
                    { label: "2022", value: "2022" },
                    { label: "2021", value: "2021" },
                    { label: "2020", value: "2020" },
                  ]}
                  onDropdownChange={(option) =>
                    console.log("Dropdown changed:", option)
                  }
                />
              </div>

              {/* Right Section - Pie Chart (30%) */}
              <div className="w-full bg-white rounded-[1.5rem]">
                <PieChart
                  title="Top Jobs"
                  data={[
                    { name: "Job 1", value: 25, color: "#087BB3" },
                    { name: "Job 2", value: 40, color: "#1D4ED8" },
                    { name: "Job 3", value: 35, color: "#08384F" },
                  ]}
                  showLabels={true}
                  showLegend={true}
                />
              </div>
            </div>
          </div>

          {/* Separate Pie Chart Block */}
          <div className="w-full mt-5">
            <TopUsers />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
