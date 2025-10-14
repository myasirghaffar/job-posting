import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BellIcon,
  UserIcon,
  ArrowLeftIcon,
} from "../../../../assets/icons/icons";
import ProposalDetails from "./ProposalDetails";
import ContractorInfo from "./ContractorInfo";
import JobDetails from "./JobDetails";
import FilesDocuments from "./FilesDocuments";

const BidDetail = ({ bidId, onBack }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("proposal");

  // Mock bid data - in real app, this would come from API based on bidId
  const bidData = {
    id: bidId || 1,
    contractorName: "Rodriguez Construction",
    status: "Pending",
    jobTitle: "Kitchen Renovation Project",
    clientName: "John Smith",
    budgetRange: "$1500 - $1200",
    category: "Construction/Remodeling",
    location: "Austin, TX",
    bidAmount: 18500,
    timeline: "6 weeks",
    jobBudget: 2666,
  };

  const tabs = [
    { id: "proposal", label: "Proposal Details" },
    { id: "contractor", label: "Contractor Info" },
    { id: "job", label: "Job Details" },
    { id: "files", label: "Files & Documents" },
  ];

  const handleAcceptBid = () => {
    // Handle accept bid logic
    console.log("Accepting bid:", bidData.id);
  };

  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="bg-white rounded-[1.5rem] space-y-4 sm:space-y-5 md:space-y-6 max-w-full p-6">
        {/* Bid Header */}
        <div className="space-y-4 sm:space-y-5 md:space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-semibold text-secondary">
                Bid from {bidData.contractorName}
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-medium bg-[#8D909233] border border-[#8D909233] text-[#8D9092]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#8D9092]"></div>
                {bidData.status}
              </span>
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
                      ? "bg-primary-500 text-white shadow-sm font-semibold text-sm font-poppins border border-[#2A2A2A08]"
                      : "text-secondary font-medium text-xs font-poppins border border-[#2A2A2A08] bg-[#F9FAFB] hover:text-secondary hover:bg-white/50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              onClick={handleAcceptBid}
              className="bg-primary-500 hover:bg-primary-600 text-white text-xs px-6 py-3 rounded-md font-medium font-poppins transition-colors w-full xl:w-auto"
            >
              Accept Bid
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="">
          {activeTab === "proposal" && <ProposalDetails bidData={bidData} />}
          {activeTab === "contractor" && <ContractorInfo bidData={bidData} />}
          {activeTab === "job" && <JobDetails bidData={bidData} />}
          {activeTab === "files" && <FilesDocuments bidData={bidData} />}
        </div>
      </div>
    </div>
  );
};

export default BidDetail;
