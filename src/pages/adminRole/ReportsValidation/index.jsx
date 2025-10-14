import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardCardsContainer from "./features/FlaggedUsers/features/dashboardCard";
import FlaggedUsersTable from "./features/FlaggedUsers/features/FlaggedUsersTable";

const ReportsValidation = () => {
  const [currentView, setCurrentView] = useState("list"); // "list" or "detail"
  const [selectedBid, setSelectedBid] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Auto-select Stripe Transactions when on main payments route
  useEffect(() => {
    if (location.pathname === "/admin/reports") {
    }
  }, [location.pathname]);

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
          </div>

          {/* Separate Pie Chart Block */}
          <div className="w-full mt-5">
            <FlaggedUsersTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsValidation;
