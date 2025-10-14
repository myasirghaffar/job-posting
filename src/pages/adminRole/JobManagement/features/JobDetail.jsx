import React, { useState } from "react";
import {
  EditIcon,
  FlagIcon,
  LocationIcon,
  DollarIcon,
  CalendarIcon3,
} from "../../../../assets/icons/icons";
import Overview from "./Overview";
import Bids from "./Bids";
import ClientInfo from "./ClientInfo";
import FilesDocs from "./FilesDocs";
import Activity from "./Activity";

const JobDetail = ({ jobId, onBack }) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock job data - in real app, this would come from API based on jobId
  const jobData = {
    id: jobId || 1,
    title: "Kitchen Renovation Project",
    status: "Active",
    location: "Austin, TX",
    postedDate: "Posted 2024-06-01",
    budget: "$15,000 - $25,000",
    totalBids: 2,
    averageBid: 923.0,
    views: 23,
    daysActive: 3,
    estimatedDuration: "6-8 weeks",
    deadline: "2024-07-15",
    category: "Construction / Remodeling",
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "bids", label: `Bids(${jobData.totalBids})` },
    { id: "client", label: "Client Info" },
    { id: "files", label: "Files & Docs" },
    { id: "activity", label: "Activity" },
  ];

  const handleEditJob = () => {
    console.log("Editing job:", jobData.id);
  };

  const handleFlagJob = () => {
    console.log("Flagging job:", jobData.id);
  };

  const handleSuspendJob = () => {
    console.log("Suspending job:", jobData.id);
  };

  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="bg-white rounded-[1.5rem] space-y-4 sm:space-y-5 md:space-y-6 max-w-full p-6">
        {/* Job Header */}
        <div className="space-y-4 sm:space-y-5 md:space-y-6">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-semibold text-secondary">
                {jobData.title}
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-medium bg-[#05C16833] border border-[#05C16833] text-[#14CA74]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#14CA74]"></div>
                {jobData.status}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleEditJob}
                className="flex items-center gap-2 px-4 py-2 border border-primary-500 rounded-md text-xs font-medium font-poppins text-primary-500 hover:bg-primary-500/10 transition-colors"
              >
                <EditIcon className="w-3 h-3 text-primary-500" />
                Edit Job
              </button>
              <button
                onClick={handleFlagJob}
                className="flex items-center gap-2 px-4 py-2 border border-primary-500 rounded-md text-xs font-medium font-poppins text-primary-500 hover:bg-primary-500/10 transition-colors"
              >
                <FlagIcon className="w-3 h-3 text-primary-500" />
                Flag Job
              </button>
              <button
                onClick={handleSuspendJob}
                className="px-4 py-2 bg-primary-500 text-white rounded-md text-xs font-medium font-poppins hover:bg-primary-900 transition-colors"
              >
                Suspend Job
              </button>
            </div>
          </div>

          {/* Job Details */}
          <div className="flex flex-col md:flex-row items-center gap-6 text-sm text-[#2A2A2AB0]">
            <div className="flex items-center gap-2">
              <LocationIcon className="w-3 h-3 text-secondary/50" />
              <span>{jobData.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon3 className="w-3 h-3 text-secondary/50" />
              <span>{jobData.postedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarIcon className="w-3 h-3 text-secondary/50" />
              <span>{jobData.budget}</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
            <div
              className={`flex flex-col sm:flex-row items-stretch sm:items-center p-2 gap-1 border border-[#2A2A2A08] rounded-2xl bg-[#F9FAFB] w-full ${
                tabs.length <= 3 ? "xl:w-[60%]" : "xl:w-[70%]"
              }`}
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex-1 ${
                    activeTab === tab.id
                      ? "bg-primary-500 text-white shadow-sm font-medium text-xs font-poppins border border-[#2A2A2A08]"
                      : "text-secondary font-medium text-xs font-poppins border border-[#2A2A2A08] bg-[#F9FAFB] hover:text-secondary hover:bg-white/50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="">
          {activeTab === "overview" && <Overview jobData={jobData} />}
          {activeTab === "bids" && <Bids jobData={jobData} />}
          {activeTab === "client" && <ClientInfo jobData={jobData} />}
          {activeTab === "files" && <FilesDocs jobData={jobData} />}
          {activeTab === "activity" && <Activity jobData={jobData} />}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
