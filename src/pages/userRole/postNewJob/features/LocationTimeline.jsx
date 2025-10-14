import React, { useRef, useState } from "react";
import {
  LocationIcon,
  FolderSetting,
  Calendar,
} from "../../../../assets/icons/icons";

function LocationTimeline() {
  const dateInputRef = useRef(null);

  const [formData, setFormData] = useState({
    location: "",
    projectDeadline: "",
  });

  const handleIconClick = () => {
    if (dateInputRef.current) {
      // Opens native date picker
      if (dateInputRef.current.showPicker) {
        dateInputRef.current.showPicker();
      } else {
        dateInputRef.current.click(); // fallback for browsers without showPicker
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="gap-4">
      {/* Form Card */}
      <div className="bg-[#FFFFFF] rounded-[1.25rem] shadow-sm border border-[#2A2A2A08] leading-[120%]">
        <div className="px-4 py-6">
          <h1 className="text-[1.125rem] sm:text-[1.25rem] font-semibold font-poppins text-[#2A2A2A] mb-4 sm:mb-6">
            Location & Timeline
          </h1>
          <div className="flex flex-col gap-4">
            {/* Location Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center w-[25px] pointer-events-none">
                <LocationIcon />
              </div>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Location (ZIP Code)"
                className="w-full pl-10 pr-4 py-3 bg-[#F9FAFB] border border-[#00000008] rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent placeholder:text-[#2A2A2A] text-[0.875rem] font-normal font-poppins"
              />
            </div>

            {/* Project Deadline Input with clickable icon */}
            <div className="relative">
              <div
                className="absolute inset-y-0 left-0 pl-3 flex items-center w-[25px] cursor-pointer"
                onClick={handleIconClick}
              >
                <FolderSetting />
              </div>
              <input
                ref={dateInputRef}
                id="deadline-input"
                type="date"
                name="projectDeadline"
                value={formData.projectDeadline}
                onChange={handleInputChange}
                placeholder="Project Deadline"
                className="w-full pl-10 pr-10 py-3 bg-[#F9FAFB] border border-[#00000008] rounded-[16px] 
                focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent  
                placeholder:text-[#2A2A2A] text-[0.875rem] font-normal font-poppins 
                [&::-webkit-calendar-picker-indicator]:opacity-0
                [&::-webkit-calendar-picker-indicator]:absolute 
                [&::-webkit-calendar-picker-indicator]:w-full
                [&::-webkit-calendar-picker-indicator]:h-full
                [&::-webkit-calendar-picker-indicator]:cursor-pointer"
              />
              <div className="absolute inset-y-0 right-3 flex items-center cursor-pointer pointer-events-none">
                <Calendar className="w-5 h-5 text-gray-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LocationTimeline;
