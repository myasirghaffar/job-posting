import React from "react";
import {
  AcceptedIcon,
  ClockIcon,
  CalendarIcon2,
} from "../../../../assets/icons/icons";

const Overview = ({ jobData }) => {
  const projectSpecifications = [
    "Remove existing cabinets and countertops",
    "Install 18 linear feet of upper cabinets",
    "Install 12 linear feet of lower cabinets with drawers",
    "Install quartz countertops with undermount sink",
    "Install subway tile backsplash",
    "Update electrical for new appliances",
    "Rough plumbing for island sink",
  ];

  const requiredSkills = [
    "Cabinet Installation",
    "Countertops",
    "Tile Work",
    "Bathroom Renovation",
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[60%_38%] gap-6">
      {/* Left Column */}
      <div className="space-y-6">
        {/* Job Description */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B]">
          <h3 className="text-xl font-medium text-secondary mb-4">
            Job Description
          </h3>
          <p className="text-[#979797] text-[0.8125rem] font-normal leading-relaxed mb-4">
            Complete kitchen remodel including removal of existing cabinets,
            installation of new custom cabinets, quartz countertops, tile
            backsplash, new appliances, and updated electrical/plumbing as
            needed. Kitchen is approximately 200 sq ft with island.
          </p>

          <div className="mt-4">
            <h4 className="text-xl font-medium text-secondary mb-3">
              Required Skills:
            </h4>
            <div className="flex flex-wrap gap-2">
              {requiredSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-[#1D4ED81A] text-[#1D4ED8] text-xs font-semibold rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Project Specifications */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B]">
          <h3 className="text-xl font-medium text-secondary mb-4">
            Project Specifications
          </h3>
          <ul className="space-y-3">
            {projectSpecifications.map((spec, index) => (
              <li key={index} className="flex items-start gap-3">
                <AcceptedIcon className="w-4 h-4 text-green-600" />
                <span className="text-[#979797] text-[0.8125rem] font-normal">
                  {spec}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        {/* Job Statistics */}
        <div className="bg-[#F9FAFB] rounded-xl p-6 shadow-sm border border-[#2A2A2A08]">
          <h3 className="text-xl font-medium text-secondary mb-4">
            Job Statistics
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">
                Total Bids:
              </span>
              <span className="font-medium text-[0.8125rem] text-secondary">
                {jobData.totalBids}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">
                Average Bid:
              </span>
              <span className="font-medium text-[0.8125rem] text-secondary">
                ${jobData.averageBid.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">Views:</span>
              <span className="font-medium text-[0.8125rem] text-secondary">
                {jobData.views}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">
                Days Active:
              </span>
              <span className="font-medium text-[0.8125rem] text-secondary">
                {jobData.daysActive}
              </span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-[#F9FAFB] rounded-xl p-6 shadow-sm border border-[#2A2A2A08]">
          <h3 className="text-xl font-medium text-secondary mb-4">Timeline</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <ClockIcon className="w-4 h-4 text-[#979797] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[#2A2A2ACC] text-xs font-normal mb-1">
                  Estimated Duration:
                </p>
                <p className="font-semibold text-sm text-secondary">
                  {jobData.estimatedDuration}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CalendarIcon2 className="w-4 h-4 text-[#979797] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[#2A2A2ACC] text-xs font-normal mb-1">
                  Deadline:
                </p>
                <p className="font-semibold text-sm text-secondary">
                  {jobData.deadline}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Category */}
        <div className="bg-[#F9FAFB] rounded-xl p-6 shadow-sm border border-[#2A2A2A08]">
          <h3 className="text-xl font-medium text-secondary mb-4">Category</h3>
          <div className="flex justify-between items-center">
            <span className="px-3 py-1 bg-[#1D4ED81A] text-[#1D4ED8] text-xs font-semibold rounded-full">
              {jobData.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
