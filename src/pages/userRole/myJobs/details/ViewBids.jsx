import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ProposalMessageIcon } from "../../../../assets/icons/icons";

const ViewBids = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("My Jobs");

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
  ];

  const bids = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      verified: true,
      tags: ["Plumbing", "Kitchen Renovation"],
      description:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      budget: "$26.00",
      time: "3-4 weeks",
      submitted: "1/23/2023",
      proposal:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      amount: "$2,500",
    },
    {
      id: 2,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      verified: true,
      tags: ["Plumbing", "Kitchen Renovation"],
      description:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      budget: "$26.00",
      time: "3-4 weeks",
      submitted: "1/23/2023",
      proposal:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      amount: "$2,500",
    },
    {
      id: 3,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      verified: true,
      tags: ["Plumbing", "Kitchen Renovation"],
      description:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      budget: "$26.00",
      time: "3-4 weeks",
      submitted: "1/23/2023",
      proposal:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      amount: "$2,500",
    },
    {
      id: 4,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      verified: true,
      tags: ["Plumbing", "Kitchen Renovation"],
      description:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      budget: "$26.00",
      time: "3-4 weeks",
      submitted: "1/23/2023",
      proposal:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      amount: "$2,500",
    },
  ];

  return (
    <>
      <div className="min-h-screen rounded-[20px] bg-primary-50 mt-3 p-3 sm:p-4 md:p-6 overflow-x-hidden">
        <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
          {/* Top Section with Full Width Content */}
          <div className="w-full">
            {/* Main Content - Full Width */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm">
                {/* Header with Back Button */}

                {/* Tab Content */}
                <div className="space-y-3 sm:space-y-4">
                  {myJobsData.map((job) => (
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
                          <span className="bg-[#1D4ED81A] text-[#1D4ED8] text-xs font-medium px-2 sm:px-2.5 py-0.5 rounded-full w-fit">
                            {job.status}
                          </span>
                        </div>
                      </div>

                      {/* Job Details */}
                      <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 mb-3 sm:mb-4">
                        {/* Left Section - Description */}
                        <div className="flex-1 xl:flex-[2]">
                          <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                            Description
                          </p>
                          <p className="text-xs sm:text-[0.75rem] text-[#9CA3AF] font-normal">
                            {job.description}
                          </p>
                        </div>

                        {/* Right Section - Days, Location, Amount */}
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8 xl:gap-12  justify-start">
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
                <div className="mb-3 sm:my-4">
                  <p className=" text-[1.25rem] font-poppins font-medium leading-[122%] text-[#2A2A2A] ">
                    4 Bids Received
                  </p>
                </div>

                {/* Bids List */}
                <div className="space-y-4">
                  {bids.map((b, idx) => (
                    <div
                      key={b.id}
                      className="rounded-2xl border border-[#2A2A2A0D] bg-[#F9FAFE] shadow-sm"
                    >
                      {/* Top Row: Avatar, name, tags */}
                      <div className="flex items-start justify-between p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                          {/* Avatar */}
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F4F6] text-[#6B7280] text-sm font-semibold">
                            {b.name?.[0]}
                          </span>

                          {/* Name + Email + Verified */}
                          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-[60px]">
                            {/* Name + Email (centered vertically) */}
                            <div className="flex flex-col gap-1 self-center">
                              <p className="text-[1.25rem] font-medium text-[#2A2A2A] font-poppins leading-[120%]">
                                {b.name}
                              </p>
                              <p className="text-[0.75rem] font-normal text-[#9CA3AF] font-poppins leading-[150%]">
                                {b.email}
                              </p>
                            </div>

                            {/* Verified Badge */}
                            {b.verified && (
                              <span className="inline-flex items-center gap-1 rounded-[2.05px] bg-[#05C16833] border border-[#05C16833] px-3.5 py-1 text-[10px] font-medium text-[#14CA74]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#05C168]"></span>
                                Verified
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {b.tags.map((t, i) => (
                            <span
                              key={i}
                              className="bg-[#1D4ED81A] text-[#1D4ED8] text-xs font-medium px-2 sm:px-3 py-1 rounded-full w-fit"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Details Row */}
                      <div className="px-4 sm:px-5 pb-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                          <div>
                            <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                              Description
                            </p>
                            <p className="text-xs sm:text-[0.75rem] text-[#9CA3AF] leading-[150%] font-normal font-poppins">
                              {b.description}
                            </p>
                          </div>
                          <div className="ml-20">
                            <p className="text-[11px] sm:text-xs text-[#6B7280]">
                              Budget
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8]">
                              {b.budget}
                            </p>
                          </div>
                          <div className="ml-20">
                            <p className="text-[11px] sm:text-xs text-[#6B7280]">
                              Time
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8]">
                              {b.time}
                            </p>
                          </div>
                          <div className="ml-20">
                            <p className="text-[11px] sm:text-xs text-[#6B7280]">
                              Submitted
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8]">
                              {b.submitted}
                            </p>
                          </div>
                        </div>
                        <p className="mt-2 text-sm sm:text-base font-medium text-[#14CA74]">
                          {b.amount}
                        </p>
                      </div>

                      {/* Proposal box */}
                      <div className="mx-4 sm:mx-5 mb-4 rounded-xl border border-[#00000008] bg-[#FFFFFF]">
                        <div className="flex items-center gap-2 px-3 sm:px-4 py-2  text-[0.875rem] font-semibold font-poppins text-[#2A2A2A]">
                          <ProposalMessageIcon />
                          Proposal Message
                        </div>
                        <div className="px-3 sm:px-4 py-3">
                          <p className="text-[0.6875rem] sm:text-xs font-poppins font-normal text-[#6B7280] leading-relaxed">
                            {b.proposal}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      {idx === 0 && (
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 px-4 sm:px-5 pb-4">
                          <button
                            onClick={() =>
                              navigate("/user/my-jobs/confirm-selection")
                            }
                            className="rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#1B46C5]"
                          >
                            Accept
                          </button>
                          <button className="rounded-[10px] border border-[#E5E7EB] bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#111827] hover:bg-[#F9FAFB]">
                            Counter
                          </button>
                          <button className="rounded-[10px] border border-[#E5E7EB] bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#111827] hover:bg-[#F9FAFB]">
                            Reject
                          </button>
                          <button className="rounded-[10px] border border-[#E5E7EB] bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#111827] hover:bg-[#F9FAFB]">
                            Invite
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewBids;
