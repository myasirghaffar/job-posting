import React, { useState } from "react";
import DashboardCardsContainer from "./features/dashboardCard";
import QuickAction from "./features/QuickAction";
import JobDetail from "../../adminRole/JobManagement/features/JobDetail";
import TableHeader from "../../../components/JobPostingResuable/TableHeader";
import ReuseableCard from "../../adminRole/WorkOrders/features/ReuseableCard";
import RecentJob from "./features/RecentJob";
import JobsDetails from "./features/JobsDetails";

const UserDashboard = () => {
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    dateRange: "",
    turmas: "",
    curso: "",
  });
  return (
    <>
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
              <div className="rounded-[1.5rem]">
                <QuickAction />
              </div>
              <div className="bg-white rounded-t-xl">
                <RecentJob Heading={"Recent Jobs"} />
                <JobsDetails Heading={"Kitchen Renovation"} status={"Active"} />
                <JobsDetails
                  Heading={"Kitchen Renovation"}
                  status={"In Progress"}
                />
                <JobsDetails
                  Heading={"Kitchen Renovation"}
                  status={"Completed"}
                />
                <JobsDetails
                  Heading={"Kitchen Renovation"}
                  status={"Completed"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserDashboard;
