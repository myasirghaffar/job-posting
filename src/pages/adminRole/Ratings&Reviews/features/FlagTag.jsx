import React from "react";
import { StarIcon } from "@heroicons/react/24/solid";

function FlagTag({
  heading,
  reviewerName,
  reviewHeading,
  headingText,
  flagStatus,
}) {
  const FlagIcon = ({ className, ...props }) => (
    <svg
      width="14"
      height="13"
      viewBox="0 0 14 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M3.20801 11.9163V7.58301M3.20801 7.58301V2.16634M3.20801 7.58301L4.54592 7.31542C5.44012 7.13724 6.36681 7.22229 7.21363 7.56026C8.13102 7.92698 9.14062 7.9954 10.0991 7.7558L10.215 7.72709C10.3796 7.68601 10.5257 7.59109 10.6301 7.45741C10.7346 7.32373 10.7913 7.15897 10.7913 6.98934V2.99888C10.7913 2.90017 10.7688 2.80277 10.7255 2.71406C10.6822 2.62534 10.6193 2.54766 10.5415 2.48689C10.4637 2.42612 10.3731 2.38387 10.2766 2.36333C10.18 2.3428 10.08 2.34453 9.98426 2.36838C9.10057 2.58915 8.16979 2.52585 7.32413 2.18747L7.21363 2.14359C6.36697 1.80573 5.44049 1.72068 4.54647 1.89876L3.20801 2.16634M3.20801 2.16634V1.08301"
        stroke="white"
        strokeWidth="0.8125"
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <div className="px-4 sm:px-5 md:px-6 pt-2 pb-6">
      <div className="w-full p-4 sm:p-5 md:p-6 mx-auto bg-[#FF5A6517] border border-[#0000001F] rounded-[16px]">
        {/* Review Header */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
            <h6 className="text-[1.25rem] font-Poppins font-medium leading-[14.37px] text-[#2A2A2A]">
              {heading}
            </h6>
            <div className="flex items-center justify-center gap-1 bg-[#EA1926] rounded-[4.11px] text-[0.75rem] font-medium font-Poppins text-white py-1 px-[15px] shadow-[1.03px_1.03px_1.03px_0px_#10193466] w-fit">
              <FlagIcon className="w-4 h-4" />
              <span>{flagStatus || "Flag"}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Stars */}
            <div className="flex text-yellow-400">
              {[...Array(4)].map((_, i) => (
                <StarIcon key={i} className="h-5 w-5" />
              ))}
              <StarIcon className="h-5 w-5 text-gray-300" />
            </div>
            <h6 className="text-primary font-Poppins text-[0.75rem] leading-[16px] font-semibold">
              4.5
            </h6>
            <span className="font-Poppins text-[#2A2A2A] text-[0.875rem] font-medium">
              {reviewerName}
            </span>
          </div>
        </div>

        {/* Review Content */}
        <div className="flex flex-col gap-2 mt-3">
          <p className="font-poppins text-[#2A2A2A] text-[1rem] font-semibold">
            {reviewHeading}
          </p>
          <p className="text-[#2A2A2A99] text-[0.8125rem] font-normal leading-[150%]">
            {headingText}
          </p>
        </div>

        {/* Flag Reasons */}
        <div className="px-4 sm:px-5 py-4 sm:py-6 flex flex-col bg-[#FFFFFF] rounded-[10px] gap-2 mt-4">
          <h6 className="text-[#2A2A2A] text-[1rem] leading-[17px] font-semibold font-Poppins">
            Flag Reason:
          </h6>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
            <h6 className="text-[#2A2A2A99] text-[0.8125rem] leading-[150%] font-normal font-Poppins">
              Spam/Fake review
            </h6>
            <h6 className="text-[#2A2A2A99] text-[0.8125rem] leading-[150%] font-normal font-Poppins">
              Flagged on 2024-06-01 by User Report
            </h6>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4">
          <button className="px-6 py-3 bg-primary text-white rounded-[4.11px] font-medium text-[0.75rem] shadow-[1.03px_1.03px_1.03px_0px_#10193466] leading-[10.26px] hover:bg-blue-700 transition w-full sm:w-auto">
            {flagStatus || "Approve"}
          </button>
          <button className="flex justify-center items-center gap-1 px-6 py-3 border-[0.62px] border-[#1D4ED8] rounded-[4.11px] text-[0.75rem] text-primary font-medium leading-[10.26px] shadow-[1.03px_1.03px_1.03px_0px_#10193466] hover:bg-blue-50 transition w-full sm:w-auto">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default FlagTag;
