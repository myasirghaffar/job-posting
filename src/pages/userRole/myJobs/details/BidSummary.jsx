import React, { useState } from "react";
import { BadgeIcon, LeftDirectionArrow } from "../../../../assets/icons/icons";
import { useNavigate } from "react-router-dom";

const BidSummary = () => {
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate();

  const contractor = {
    name: "Alice Johnson",
    email: "alice.johnson@company.com",
    verified: true,
    tags: ["Plumbing", "Kitchen Renovation"],
    description:
      "Licensed general contractor with 15+ years experience in residential and commercial construction.",
    budget: "$25.00",
    time: "3–4 weeks",
    submitted: "1/23/2023",
  };

  const project = {
    title: "Kitchen Renovation – Modern Upgrade",
    details:
      "Complete kitchen remodel including cabinets, countertops, and appliances.",
    location: "6391 Elgin St. Celi",
  };

  const payment = {
    projectPayment: 18500,
    platformFee: 925,
    processingFee: 266,
  };
  const total =
    payment.projectPayment + payment.platformFee + payment.processingFee;

  const format = (n) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD" });

  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl p-4 sm:p-5 md:p-6 shadow-sm border border-[#2A2A2A0D]">
          <div className="flex items-center gap-2 text-[#2A2A2A]">
            <div onClick={() => navigate(-1)} className="cursor-pointer ">
              <LeftDirectionArrow />
            </div>
            <h2 className="font-medium text-[#2A2A2A] text-[1.25rem] leading- [122%] ">
              Confirm Your Selection
            </h2>
          </div>

          {/* Selected Contractor */}
          <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#FBFCFF]">
            <div className="flex items-center gap-2 p-3 border-b border-[#EEF2FF]">
              <div className="cursor-pointer ">
                <BadgeIcon />
              </div>{" "}
              <p className="text-sm font-semibold text-[#111827]">
                Selected Contractor
              </p>
              {contractor.verified && (
                <span className="ml-auto inline-flex items-center gap-1 rounded-[2px] bg-[#05C16833] px-3 py-0.5 text-[10px] font-medium text-[#05C168]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#05C168]" />
                  Verified
                </span>
              )}
            </div>

            <div className="p-4">
              {/* Avatar + Name/Email */}
              <div className="flex justify-between items-start gap-3">
                <div className="flex items-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F4F6] text-[#6B7280] text-sm font-semibold">
                    {contractor.name[0]}
                  </span>
                  <div className="space-y-1">
                    <p className="text-[1.0625rem] font-poppins font-medium text-[#2A2A2A] leading-[120%]">
                      {contractor.name}
                    </p>
                    <p className="text-[0.75rem] text-[#9CA3AF]">
                      {contractor.email}
                    </p>
                  </div>
                </div>
                {/* Tags */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {contractor.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-[#1D4ED81A] text-[#1D4ED8] text-[11px] font-semibold px-2 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 mt-6 ">
                {/* Left: Description (50%) */}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                    Description
                  </p>
                  <p className="text-[0.75rem] sm:text-xs text-[#9CA3AF] leading-[150%]">
                    {contractor.description}
                  </p>
                </div>

                {/* Right: Budget, Time, Submitted (50%) */}
                <div className="ml-10">
                  <p className="text-[11px] text-[#6B7280]">Budget</p>
                  <p className="text-sm font-medium text-[#1D4ED8]">
                    {contractor.budget}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6B7280]">Time</p>
                  <p className="text-sm font-medium text-[#1D4ED8]">
                    {contractor.time}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6B7280]">Submitted</p>
                  <p className="text-sm font-medium text-[#1D4ED8]">
                    {contractor.submitted}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Grid: Project Details + Payment Summary */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Project Details */}
            <div className="rounded-xl border border-[#F9FAFE] bg-[#F9FAFE] p-4">
              <p className="text-[1.25rem] font-semibold font-poppins text-[#2A2A2A] mb-6">
                Project Details
              </p>
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <p className="text-[1rem] font-semibold font-poppins text-[#2A2A2A] leading-[120%] ">
                    {project.title}
                  </p>
                  <p className="text-[0.75rem] text-[#6B7280] font-normal font-poppins">
                    {project.details}
                  </p>
                </div>
                <div className="text-[0.75rem] text-[#6B7280]">
                  <span className="text-[0.875rem] text-[#2A2A2AC7] font-medium font-poppins leading-[120%] ">
                    Location:
                  </span>
                  <span className="text-[#1D4ED8] text-[0.875rem] leading-[120%] font-poppins cursor-pointer">
                    {project.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="rounded-xl border border-[#2A2A2A08] bg-[#F9FAFE] p-4">
              <p className="text-[1.25rem] font-semibold font-poppins text-[#2A2A2A] mb-3">
                Payment Summary
              </p>
              <div className="space-y-2 text-[0.8125rem]">
                <div className="flex items-center justify-between">
                  <span className="text-[#2A2A2ACC] font-normal font-poppins text-[0.75rem] leading-[18px] ">
                    Project Payment
                  </span>
                  <span className="text-[#2A2A2A] font-medium font-poppins text-[0.8125rem] leading-[22px] ">
                    {format(payment.projectPayment)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#2A2A2ACC] font-normal font-poppins text-[0.75rem] leading-[18px] ">
                    Platform Fee (5%)
                  </span>
                  <span className="text-[#2A2A2A] font-medium font-poppins text-[0.8125rem] leading-[22px] ">
                    {format(payment.platformFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#2A2A2ACC] font-normal font-poppins text-[0.75rem] leading-[18px] ">
                    Processing Fee
                  </span>
                  <span className="text-[#2A2A2A] font-medium font-poppins text-[0.8125rem] leading-[22px] ">
                    {format(payment.processingFee)}
                  </span>
                </div>
                <div className="h-px bg-[#EEF2FF] my-2" />
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-[#2A2A2A] font-medium font-poppins text-[0.8125rem] leading-[22px] ">
                    Total Amount
                  </span>
                  <span className="text-[#1D4ED8] text-[0.875rem] leading-[120%] font-poppins cursor-pointer">
                    {format(total)}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-[#00000008] bg-[#FFFFFF] p-3">
                <p className="flex items-center gap-3 text-[0.875rem] font-semibold text-[#2A2A2A] leading-[10px] mb-4">
                  <BadgeIcon />
                  Payment Protection
                </p>
                <p className="text-[#6B7280] text-[0.6875rem] leading-[22px] font-normal font-poppins mt-1">
                  Your payment is held securely and only released when you{" "}
                  <br />
                  approve completed milestones.
                </p>
              </div>
            </div>
          </div>

          {/* Agreement + Buttons */}
          <div className="mt-4 flex flex-col gap-4">
            <label className="inline-flex items-center gap-2 text-[0.75rem] text-[#6B7280]">
              <input
                type="checkbox"
                className="appearance-none h-4 w-4 rounded border-2 border-[#1D4ED8] checked:bg-[#1D4ED8] focus:ring-0 focus:outline-none"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>
                I agree to the Terms of Service and confirm I want to hire Sarah
                Johnson for this project.
              </span>
            </label>

            <div className="flex items-center justify-end gap-3">
              <button className="px-12 py-4 rounded-[9px] bg-[#F4F4F4] text-[#6B7280] border border-[#1D4ED814] text-[16px] font-medium">
                Cancel
              </button>
              <button
                disabled={!agree}
                className={`px-8 py-4 rounded-[12px] text-[#FFFFFF] text-[1rem] font-semibold shadow-sm ${
                  agree
                    ? "bg-[#1D4ED8] hover:bg-[#1B46C5] shadow-[0px_4px_18.6px_0px_#00000040]"
                    : "bg-[#93B0FF] shadow-[0px_4px_18.6px_0px_#00000040]"
                }`}
              >
                Accept & Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BidSummary;
