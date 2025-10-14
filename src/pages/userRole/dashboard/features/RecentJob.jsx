import React from "react";
import { Calendar, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

// ✅ Reusable Card Component
function RecentJob({ Heading }) {
  const navigate = useNavigate();

  return (
    <div className="px-4 sm:px-5 md:px-6 pb-6 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h6 className="text-[1.25rem] font-medium font-poppins text-[#2A2A2A]">
          {Heading}
        </h6>
        <button className="bg-[#1D4ED8] hover:bg-blue-700 text-white text-sm px-8 py-4 rounded-md shadow-[1.03px_1.03px_1.03px_0px_#10193466]">
          View All
        </button>
      </div>
    </div>
  );
}

export default RecentJob;
