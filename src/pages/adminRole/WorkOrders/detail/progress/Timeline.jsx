import React from "react";
import { Calendar, Clock } from "lucide-react";

function Timeline({ number, Heading }) {
  // Milestones array

  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#8D90922B] shadow-[0px_10px_10px_0px_#0000000D]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:gap-10 gap-2">
          <div>
            <h6 className="text-[1.25rem] font-medium font-poppins text-[#2A2A2A]">
              {Heading}
            </h6>
            <p className="text-gray-400 text-sm">{number}</p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-3">
          <p className="text-[#2A2A2AC7] font-medium font-poppins text-[0.875rem]">
            Progress: 65%
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[0.75rem] text-[#2A2A2A7A] gap-4">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>Started: 2024-05-15</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>Due: 2024-07-01</span>
            </div>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full w-[65%]"></div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;
