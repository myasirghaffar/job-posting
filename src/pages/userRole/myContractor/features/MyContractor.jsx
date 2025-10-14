import React, { useState } from "react";

const MyContractors = () => {
  const [activeTab, setActiveTab] = useState("All");

  const contractors = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      status: "Available",
      verified: true,
      skills: ["Plumbing", "Kitchen Renovation"],
      completedJobs: "03",
      totalSpent: "$18,500",
      lastWorked: "1/23/2023",
    },
    {
      id: 2,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      status: "Busy",
      verified: true,
      skills: ["Plumbing", "Kitchen Renovation"],
      completedJobs: "03",
      totalSpent: "$18,500",
      lastWorked: "1/23/2023",
    },
  ];

  const STATUS_STYLES = {
    Available: "bg-[#1D4ED81A] text-[#1D4ED8] ",
    Busy: "bg-[#FEF3C7] text-[#B17444] ",
  };

  return (
    <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
      <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
        {/* Tabs */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <div className="flex flex-row flex-wrap bg-gray-100 py-2 px-2 sm:px-3 rounded-2xl gap-1">
            {["All", "Available", "Busy"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-4 py-2 sm:py-3 rounded-md text-xs sm:text-[0.7719rem] font-medium font-poppins transition-colors ${
                  activeTab === tab
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-poppins font-medium text-gray-900 mb-6 text-center sm:text-left">
          My Contractors
        </h3>

        {/* Contractor Cards */}
        <div className="space-y-4">
          {contractors
            .filter((c) => activeTab === "All" || c.status === activeTab)
            .map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col gap-4"
              >
                {/* Top Section */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  {/* Left Profile */}
                  <div className="flex items-start gap-3 flex-wrap">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D9D9D9] text-[#6B7280] text-sm font-semibold"></div>
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-[#2A2A2A] font-poppins">
                        {c.name}
                      </p>
                      <p className="text-xs sm:text-sm font-normal text-[#979797] font-poppins break-all">
                        {c.email}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-wrap mt-2 lg:mt-0">
                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-semibold font-poppins  ${
                          STATUS_STYLES[c.status]
                        }`}
                      >
                        {c.status}
                      </span>
                      {c.verified && (
                        <span className="inline-flex items-center gap-1 px-4 py-1 rounded-[0.1875rem] text-xs font-normal font-poppins bg-[#05C16833] border border-[#05C16833] text-[#14CA74]">
                          <span className="h-1 w-1 rounded-full bg-[#14CA74]"></span>
                          Verified
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex gap-2 flex-wrap">
                    {c.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1 rounded-full text-xs font-semibold font-poppins bg-[#1D4ED81A] text-[#1D4ED8] "
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  {/* Stats */}
                  <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 text-sm">
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-[#2A2A2AC7] mb-1">
                        Completed Jobs
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-blue-600">
                        {c.completedJobs}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-[#2A2A2AC7] mb-1">
                        Total Spent
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-blue-600">
                        {c.totalSpent}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-[#2A2A2AC7] mb-1">
                        Last Worked
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-blue-600">
                        {c.lastWorked}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    {c.status === "Available" ? (
                      <button className="bg-[#1D4ED8] border border-[#00000008] text-[#FFFFFF] px-6 py-3 rounded-[0.5625rem] text-sm font-semibold w-full sm:w-auto">
                        Hire Again
                      </button>
                    ) : (
                      <button
                        disabled
                        className="bg-[#1D4ED8] border border-[#00000008] text-[#FFFFFF] px-6 py-3 rounded-[0.5625rem] text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                      >
                        Busy
                      </button>
                    )}
                    <button className="bg-[#FFFFFF] border border-[#1D4ED8] text-[#2A2A2A] px-6 py-3 rounded-[0.5625rem] text-sm font-semibold w-full sm:w-auto">
                      View History
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default MyContractors;
