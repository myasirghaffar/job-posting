import React, { useState } from "react";
import JobManagementComp from "./features/JobManagementComp";
import DashboardCards from "../../../components/JobPostingResuable/DashboardCards";
import DashboardCardsContainer from "./features/dashboardCard";
import JobDetail from "./features/JobDetail";

const JobManagementPage = () => {
  const [currentView, setCurrentView] = useState("list"); // "list" or "detail"
  const [selectedJob, setSelectedJob] = useState(null);

  const handleJobClick = (job) => {
    setSelectedJob(job);
    setCurrentView("detail");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setSelectedJob(null);
  };

  if (currentView === "detail") {
    return <JobDetail jobId={selectedJob?.id} onBack={handleBackToList} />;
  }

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

            {/* Job Management Component */}
            <div className="w-full">
              <JobManagementComp onJobClick={handleJobClick} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobManagementPage;
