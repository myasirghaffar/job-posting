import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MyJob = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("My Jobs");
  const [openMenuId, setOpenMenuId] = useState(null);

  // Sample data for different tabs
  const myJobsData = [
    {
      id: 1,
      title: "Kitchen Renovation Project",
      status: "Active",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 2,
      title: "Kitchen Renovation Project",
      status: "Active",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 3,
      title: "Kitchen Renovation Project",
      status: "Active",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 4,
      title: "Kitchen Renovation Project",
      status: "Active",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
  ];

  const JobinPaused = [
    {
      id: 1,
      title: "Kitchen Renovation Project",
      status: "Paused",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 2,
      title: "Kitchen Renovation Project",
      status: "Paused",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 3,
      title: "Kitchen Renovation Project",
      status: "Paused",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 4,
      title: "Kitchen Renovation Project",
      status: "Paused",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
  ];

  const JobinProgress = [
    {
      id: 1,
      title: "Kitchen Renovation Project",
      status: "In Progress",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 2,
      title: "Kitchen Renovation Project",
      status: "In Progress",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 3,
      title: "Kitchen Renovation Project",
      status: "In Progress",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 4,
      title: "Kitchen Renovation Project",
      status: "In Progress",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
  ];

  const JobComplete = [
    {
      id: 1,
      title: "Kitchen Renovation Project",
      status: "Completed",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 2,
      title: "Kitchen Renovation Project",
      status: "Completed",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 3,
      title: "Kitchen Renovation Project",
      status: "Completed",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
    {
      id: 4,
      title: "Kitchen Renovation Project",
      status: "Completed",
      description:
        "Looking for experienced contractor to install custom kitchen cabinets...",
      location: "6391 Elgin St. Celi",
      bid: "12",
      posted: "1/15/2024",
      category: "6391 Elgin St. Celi",
      estimatedCost: "$2,500",
    },
  ];

  const STATUS_STYLES = {
    Active: "bg-[#1D4ED81A] text-[#1D4ED8]",
    Paused: "bg-[#F59E0B1A] text-[#F59E0B]",
    "In Progress": "bg-[#8B5CF61A] text-[#8B5CF6]",
    Completed: "bg-[#10B9811A] text-[#10B981]",
  };

  const TAB_CONFIG = [
    { key: "My Jobs", color: "bg-[#1D4ED8] text-white" },
    { key: "Paused", color: "bg-[#1D4ED8] text-white" },
    { key: "In Progress", color: "bg-[#1D4ED8] text-white" },
    { key: "Completed", color: "bg-[#1D4ED8] text-white" },
  ];

  const renderJobs = (list) => (
    <div className="space-y-3 sm:space-y-4">
      {list.map((job) => (
        <div
          key={job.id}
          className="bg-[#F9FAFE] rounded-lg p-3 sm:p-4 md:p-6 shadow-sm border border-gray-100"
        >
          {/* Card Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-3 sm:mb-4 gap-3 sm:gap-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <h3 className="text-base sm:text-lg font-poppins font-medium text-gray-900">
                {job.title}
              </h3>
              <span
                className={`${
                  STATUS_STYLES[job.status] || "bg-gray-100 text-gray-700"
                } text-xs font-medium px-2 sm:px-2.5 py-0.5 rounded-full w-fit`}
              >
                {job.status}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/user/my-jobs/view-Bids")}
                className="bg-[#1D4ED8] text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium font-poppins hover:bg-blue-700 transition-colors w-full sm:w-auto"
              >
                View Bids
              </button>
              {/* 3-dot menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenuId((prev) => (prev === job.id ? null : job.id))
                  }
                  className="inline-flex h-8 w-4 items-center justify-center text-[#1D4ED8]"
                  aria-haspopup="menu"
                  aria-expanded={openMenuId === job.id}
                >
                  <span className="sr-only">Open menu</span>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.9375 11C8.9375 12.1371 9.86287 13.0625 11 13.0625C12.1371 13.0625 13.0625 12.1371 13.0625 11C13.0625 9.86287 12.1371 8.9375 11 8.9375C9.86287 8.9375 8.9375 9.86287 8.9375 11Z"
                      fill="#1D4ED8"
                    />
                    <path
                      d="M8.9375 17.875C8.9375 19.0121 9.86287 19.9375 11 19.9375C12.1371 19.9375 13.0625 19.0121 13.0625 17.875C13.0625 16.7379 12.1371 15.8125 11 15.8125C9.86287 15.8125 8.9375 16.7379 8.9375 17.875Z"
                      fill="#1D4ED8"
                    />
                    <path
                      d="M8.9375 4.125C8.9375 5.26213 9.86287 6.1875 11 6.1875C12.1371 6.1875 13.0625 5.26213 13.0625 4.125C13.0625 2.98787 12.1371 2.0625 11 2.0625C9.86287 2.0625 8.9375 2.98787 8.9375 4.125Z"
                      fill="#1D4ED8"
                    />
                  </svg>
                </button>

                {openMenuId === job.id && (
                  <div className="absolute right-0 bottom-full mb-2 w-48 rounded-md border border-gray-200 bg-white shadow-lg z-20">
                    <button
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      onClick={() => navigate("/user/my-jobs/track-project")}
                    >
                      Track Your Project
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 mb-3 sm:mb-4">
            {/* Left Section - Description */}
            <div className="flex-1 xl:flex-[2]">
              <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                Description
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                {job.description}
              </p>
            </div>

            {/* Right Section - Days, Location, Amount */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8 xl:gap-12 justify-start">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                  Location
                </p>
                <p className="text-xs sm:text-sm font-semibold text-blue-600">
                  {job.location}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                  Bid
                </p>
                <p className="text-xs sm:text-sm font-semibold text-blue-600">
                  {job.bid}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                  Posted
                </p>
                <p className="text-xs sm:text-sm font-semibold text-blue-600">
                  {job.posted}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                  Category
                </p>
                <p className="text-xs sm:text-sm font-semibold text-blue-600">
                  {job.category}
                </p>
              </div>
            </div>
          </div>

          {/* Estimated Project Cost */}
          <div className="pt-3 sm:pt-4 border-t border-gray-100">
            <p className="text-base sm:text-lg font-medium text-[#14CA74]">
              {job.estimatedCost}
            </p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
        <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
          {/* Top Section with Full Width Content */}
          <div className="w-full">
            {/* Main Content - Full Width */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm">
                {/* Header with Back Button */}

                {/* Tab Navigation */}
                <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row justify-between items-center">
                  <div className="flex flex-row flex-wrap sm:inline-flex bg-gray-100 py-2 px-2 sm:px-3 rounded-2xl shadow-sm gap-1">
                    {TAB_CONFIG.map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-3 sm:px-4 py-2 sm:py-3 rounded-md text-xs sm:text-[0.7719rem] font-medium font-poppins transition-colors ${
                          activeTab === tab.key
                            ? tab.color
                            : "bg-white text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        {tab.key}
                      </button>
                    ))}
                  </div>
                  <div>
                    <button
                      className={
                        "px-3 sm:px-4 py-2 sm:py-2 rounded-md text-xs sm:text-[0.7719rem] font-medium transition-colors bg-[#1D4ED8] text-white "
                      }
                    >
                      Post New Job
                    </button>
                  </div>
                </div>

                {/* Page Title */}
                <div className="mb-4 sm:mb-6">
                  <h1 className="text-base sm:text-lg md:text-[1.25rem] font-poppins font-medium text-gray-900">
                    {activeTab}
                  </h1>
                </div>

                {/* Tab Content */}
                {activeTab === "My Jobs" && renderJobs(myJobsData)}
                {activeTab === "Paused" && renderJobs(JobinPaused)}
                {activeTab === "In Progress" && renderJobs(JobinProgress)}
                {activeTab === "Completed" && renderJobs(JobComplete)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MyJob;
