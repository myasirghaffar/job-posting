import React from "react";
import { BadgeIcon } from "../../../../assets/icons/icons";

const ChangeOrderReview = () => {
  return (
    <div className="bg-white min-h-screen rounded-2xl py-8 px-4 font-sans">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-[1.25rem] font-medium text-[#2A2A2A] font-poppins mb-1">
          Change Order Review
        </h2>
        <p className="text-[0.8125rem] text-[#6B7280] font-normal font-poppins">
          Review and approve contractor-submitted project changes
        </p>
      </div>

      {/* Change Order Details */}
      <div className="flex flex-col bg-[#F9FAFE] border border-[#8D90922B] rounded-xl shadow-sm p-6 mb-6 gap-6">
        <div>
          <h2 className="text-[1.25rem] font-medium text-[#2A2A2A] font-poppins mb-1">
            Change Order Review
          </h2>
        </div>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="flex-1">
            <h3 className="font-semibold text-base text-[#2A2A2A] mb-2">
              Upgrade to Quartz Countertops:
            </h3>
            <p className="text-xs text-[#9CA3AF]">
              Client has requested to upgrade from the originally planned
              laminate countertops to premium quartz countertops with waterfall
              edge on the island.
            </p>
          </div>

          {/* Divider */}
          <div className="hidden md:block border border-[#2A2A2A33]" />

          <div className="flex-1">
            <h3 className="font-semibold text-base text-[#2A2A2A] mb-2">
              Reason for Change
            </h3>
            <p className="text-xs text-[#9CA3AF]">
              The client saw the quartz samples and preferred the durability and
              aesthetic appeal over the original laminate selection. This
              upgrade will significantly enhance the kitchen’s value and
              appearance.
            </p>
          </div>
        </div>
      </div>

      {/* Project & Cost Section */}
      <div className="flex flex-col bg-[#F9FAFE] border border-[#8D90922B] rounded-xl shadow-sm p-6 mb-6 gap-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
          <div>
            <h4 className="text-[1.25rem] font-medium text-[#2A2A2A] font-poppins mb-1">
              Kitchen Renovation- Modern Upgrade
            </h4>
            <span className="text-sm text-[#2A2A2AC7] font-poppins">
              Contractor:{" "}
              <a href="#" className="text-[#1D4ED8] font-poppins font-medium">
                Mike Johnson
              </a>
            </span>
          </div>
          <span className="bg-[#FEF3C7] text-[#B17444] text-xs font-semibold px-3 py-1 rounded-full mt-2 md:mt-0 self-start md:self-center">
            Pending
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[10rem]">
          {/* Cost Change */}
          <div className="flex flex-col gap-2">
            <h5 className="font-semibold text-[#2A2A2A] font-poppins mb-2">
              Cost Change
            </h5>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between gap-4 mb-2">
                <span className="text-[#2A2A2ACC] font-poppins">
                  Original Amount
                </span>
                <span className="font-medium text-gray-900 font-poppins">
                  $18,500.00
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-[#2A2A2ACC] font-poppins">
                  New Amount
                </span>
                <span className="font-medium text-gray-900 font-poppins">
                  $18,500.00
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-[#2A2A2ACC] font-medium font-poppins">
                  Change Amount
                </span>
                <a href="#" className="font-medium text-blue-600 font-poppins">
                  $18,500.00
                </a>
              </div>
            </div>
          </div>

          {/* Change Amount */}
          <div>
            <h5 className="font-semibold text-[#2A2A2A] font-poppins mb-2">
              Change Amount
            </h5>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-[#2A2A2ACC] font-poppins">
                  Original Timeline
                </span>
                <span className="font-medium text-gray-900 font-poppins">
                  $18,500.00
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2A2A2ACC] font-poppins">
                  Platform Fee
                </span>
                <span className="font-medium text-gray-900 font-poppins">
                  $18,500.00
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2A2A2ACC] font-medium font-poppins">
                  Time Extension
                </span>
                <span className="font-medium text-blue-600 font-poppins">
                  +1 Week
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wrapper */}
      <div className="flex justify-start">
        {/* Fee Breakdown */}
        <div className="w-full md:w-1/2 bg-[#F9FAFE] border border-[#8D90922B] rounded-xl shadow-sm p-6 mb-6 gap-6">
          <h5 className="font-semibold text-[#2A2A2A] text-[1.25rem] mb-3">
            Fee Breakdown
          </h5>

          {/* Amounts */}
          <div className="space-y-1 text-sm mb-4">
            <div className="flex justify-between pb-3">
              <span className="text-gray-500 text-[#2A2A2ACC] font-poppins">
                Change Amount
              </span>
              <span className="font-medium text-gray-900 font-poppins">
                $18,500.00
              </span>
            </div>
            <div className="flex justify-between pb-3">
              <span className="text-gray-500 text-[#2A2A2ACC] font-poppins">
                Platform Fee (5%)
              </span>
              <span className="font-medium text-gray-900 font-poppins">
                $923.00
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 text-[#2A2A2ACC] font-poppins">
                Total Additional Cost
              </span>
              <span className="font-medium text-gray-900 font-poppins">
                $2,666
              </span>
            </div>
          </div>

          {/* Platform Protection */}
          <div className="bg-[#FFFFFF] border border-[#00000008] rounded-lg p-3 flex flex-col gap-2">
            <div className="flex flex-row gap-4 items-center">
              <BadgeIcon />
              <span className="text-sm text-[#2A2A2A] text-[0.875rem] font-poppins font-semibold">
                Platform Protection
              </span>
            </div>
            <div>
              <span className="text-xs text-[#6B7280] font-poppins font-normal">
                All change orders are protected by our dispute resolution
                process.
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row gap-3 mt-6">
            <button className="bg-[#1D4ED8] hover:bg-blue-700 border border-[#1D4ED8] text-white font-semibold py-2 px-6 rounded-lg transition">
              Approve
            </button>
            <button className="bg-white border border-[#1D4ED8] text-gray-700 font-semibold py-2 px-6 rounded-lg hover:bg-gray-50 transition">
              Counter
            </button>
            <button className="bg-white border border-[#1D4ED8] text-gray-700 font-semibold py-2 px-6 rounded-lg hover:bg-gray-50 transition">
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangeOrderReview;
