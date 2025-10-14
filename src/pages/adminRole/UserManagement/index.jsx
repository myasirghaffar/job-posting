import React from "react";
import UserManagementComp from "./features/UserManagementComp";
import DashboardCards from "../../../components/JobPostingResuable/DashboardCards";
import DashboardCardsContainer from "./features/dashboardCard";

const UserManagementPage = () => {
  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Top Section with Full Width Content */}
        <div className="w-full">
          {/* Main Content - Full Width */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            {/* Dashboard Cards */}
            <div className="rounded-[1.5rem]">
              <DashboardCardsContainer />
            </div>

            {/* User Management Component */}
            <div className="w-full">
              <UserManagementComp />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagementPage;
