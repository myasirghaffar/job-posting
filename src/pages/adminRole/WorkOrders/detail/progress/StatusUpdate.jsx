import React from "react";

function StatusUpdate({ Title, StatusBy, Detail }) {
  const Check = ({ className, ...props }) => (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="20" fill="#EAEAEA" />
      <path
        d="M27.8126 20.9376C27.1876 24.0626 24.8315 27.0046 21.5242 27.6625C18.217 28.3203 14.8609 26.782 13.2005 23.8471C11.54 20.9123 11.9499 17.2432 14.2172 14.7472C16.4844 12.2512 20.3126 11.5626 23.4376 12.8126"
        stroke="#1D4ED8"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M17.1875 19.6875L20.3125 22.8125L27.8125 14.6875"
        stroke="#1D4ED8"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#8D90922B] shadow-[0px_10px_10px_0px_#0000000D]">
      {/* Header */}
      <div className="flex flex-row  gap-3">
        <Check />
        <div className="flex flex-col gap-4">
          <h6 className="text-[1.25rem] font-medium !font-poppins text-[#2A2A2A]">
            {Title}
          </h6>
          <h6 className="text-[1rem] font-normal font-poppins text-[#979797] leading-[26px] ">
            {StatusBy}
          </h6>
          <h6 className="text-[0.875rem] font-medium font-poppins text-[#2A2A2AC7] leading-[120%] ">
            {Detail}
          </h6>
        </div>
      </div>
    </div>
  );
}

export default StatusUpdate;
