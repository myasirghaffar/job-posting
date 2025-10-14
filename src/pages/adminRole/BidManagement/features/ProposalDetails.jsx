import React from "react";

const ProposalDetails = ({ bidData }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[60%_38%] gap-6">
      {/* Left Column */}
      <div className="grid grid-rows-2 gap-6 h-full">
        {/* Contractor's Message */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B] h-full flex flex-col">
          <h3 className="text-xl font-medium text-secondary mb-4">
            Contractor's Message
          </h3>
          <p className="text-[#979797] text-[0.8125rem] font-normal leading-relaxed flex-1">
            I have 8+ years of experience in kitchen remodeling and can provide
            references from recent similar projects. I specialize in custom
            cabinet installation and have completed over 45 kitchen renovations
            in the Austin area. My team includes licensed plumbers and
            electricians to handle all aspects of the renovation.
          </p>
        </div>

        {/* Materials & Specification */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B] h-full flex flex-col">
          <h3 className="text-xl font-medium text-secondary mb-4">
            Materials & Specification
          </h3>
          <ul className="space-y-2 flex-1">
            <li className="flex items-start gap-2">
              <span className="text-[#979797] text-[0.8125rem] font-normal">
                Premium grade plywood cabinets
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#979797] text-[0.8125rem] font-normal">
                Soft-close hinges and drawer slides
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#979797] text-[0.8125rem] font-normal">
                Quartz countertops (Caesarstone or similar)
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#979797] text-[0.8125rem] font-normal">
                Undermount stainless steel sink
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#979797] text-[0.8125rem] font-normal">
                Subway tile backsplash
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Right Column */}
      <div className="grid grid-rows-2 gap-6 h-full">
        {/* Bid Summary */}
        <div className="bg-[#F9FAFB] rounded-xl p-6 shadow-sm border border-[#2A2A2A08] h-full flex flex-col">
          <h3 className="text-xl font-medium text-secondary mb-4">
            Bid Summary
          </h3>
          <div className="space-y-3 flex-1">
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">
                Bid Amount:
              </span>
              <span className="font-medium text-[0.8125rem] text-secondary">
                ${bidData.bidAmount?.toLocaleString() || "18,500.00"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">
                Timeline:
              </span>
              <span className="font-medium text-[0.8125rem] text-secondary">
                {bidData.timeline || "6 weeks"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">
                Job Budget:
              </span>
              <span className="font-medium text-[0.8125rem] text-secondary">
                ${bidData.jobBudget?.toLocaleString() || "2,666"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#979797] text-xs font-normal">
                Status:
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-medium bg-[#FEF9C2] border border-[#8D909233] text-[#894B00]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#8D9092]"></div>
                Pending Review
              </span>
            </div>
          </div>
        </div>

        {/* Project Timeline */}
        <div className="bg-[#F9FAFB] rounded-xl p-6 shadow-sm border border-[#2A2A2A08] h-full flex flex-col">
          <h3 className="text-xl font-medium text-secondary mb-4">
            Project Timeline
          </h3>
          <div className="space-y-3 flex-1">
            <div className="flex justify-between items-center">
              <span className="text-secondary text-[0.8125rem] font-medium">
                Demo and prep work:
              </span>
              <span className="text-secondary text-xs font-normal">
                3-4 days
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-secondary text-[0.8125rem] font-medium">
                Plumbing and electrical:
              </span>
              <span className="text-secondary text-xs font-normal">
                2-3 days
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-secondary text-[0.8125rem] font-medium">
                Countertop installation:
              </span>
              <span className="text-secondary text-xs font-normal">
                3-4 days
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-secondary text-[0.8125rem] font-medium">
                Backsplash & finishing:
              </span>
              <span className="text-secondary text-xs font-normal">
                2-3 days
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalDetails;
