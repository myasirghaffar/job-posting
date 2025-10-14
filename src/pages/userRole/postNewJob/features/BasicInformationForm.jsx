import React, { useState } from "react";
import {
  ScannerIcond2,
  MessageIcon2,
  DescriptionIcon,
} from "../../../../assets/icons/icons";

const BasicInformationForm = () => {
  const [formData, setFormData] = useState({
    jobTitle: "",
    category: "",
    description: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const categories = [
    "Category",
    "Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Marketing",
    "Design",
    "Other",
  ];

  return (
    <div className="gap-4">
      {/* Form Card */}
      <div className="bg-[#FFFFFF] rounded-[1.25rem] shadow-sm border border-[#2A2A2A08] leading-[120%]">
        <div className="px-4 py-5 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <h1 className="text-[1.125rem] sm:text-[1.25rem] font-semibold font-poppins text-[#2A2A2A] mb-4 sm:mb-6">
            Basic Information
          </h1>
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Job Title Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none w-[25px]">
                <ScannerIcond2 />
              </div>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleInputChange}
                placeholder="Job Title"
                className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-[#F9FAFB] border border-[#00000008] rounded-[12px] sm:rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] placeholder:text-[#2A2A2A] text-[0.813rem] sm:text-[0.875rem] font-normal font-poppins"
              />
            </div>

            {/* Category Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none w-[25px]">
                <MessageIcon2 />
              </div>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-[#F9FAFB] border border-[#00000008] rounded-[12px] sm:rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] placeholder:text-[#2A2A2A] text-[0.813rem] sm:text-[0.875rem] font-normal font-poppins"
              >
                {categories.map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Description Field */}
            <div className="relative">
              <div className="absolute top-2 sm:top-3 left-3 flex items-start pointer-events-none w-[25px]">
                <DescriptionIcon />
              </div>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Description"
                rows={5}
                className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-[#F9FAFB] border border-[#00000008] rounded-[12px] sm:rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] placeholder:text-[#2A2A2A] text-[0.813rem] sm:text-[0.875rem] font-normal font-poppins"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInformationForm;
