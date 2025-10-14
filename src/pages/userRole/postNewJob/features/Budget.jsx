import React, { useState } from "react";
import {
  ScannerIcond2,
  MessageIcon2,
  BudgetIcon,
} from "../../../../assets/icons/icons";

function Budget() {
  const [formData, setFormData] = useState({
    budgetType: "",
    jobTitle: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className=" gap-4">
      {/* Header */}

      {/* Form Card */}
      <div className="bg-[#FFFFFF] rounded-[1.25rem] shadow-sm b border border-[#2A2A2A08] leading-[120%] ">
        <div className="px-4 py-6">
          <h1 className="text-[1.125rem] sm:text-[1.25rem] font-semibold font-poppins text-[#2A2A2A] mb-4 sm:mb-6">
            Budget
          </h1>
          <div className="flex flex-col gap-4">
            {/* Budget Type */}
            <div className="relative">
              <div className=" absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none w-[25px]">
                <BudgetIcon />
              </div>
              <input
                type="text"
                name="budgetType"
                value={formData.budgetType}
                onChange={handleInputChange}
                placeholder="Budget Type"
                className="w-full pl-10 pr-4 py-3 bg-[#F9FAFB] border border-[#00000008]  rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent  placeholder:text-[#2A2A2A]  text-[0.875rem] font-normal font-poppins"
              />
            </div>

            {/* Budget Amount */}
            <div className="relative">
              <div className=" absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none w-[25px]">
                <MessageIcon2 />
              </div>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleInputChange}
                placeholder="Job Title"
                className="w-full pl-10 pr-4 py-3 bg-[#F9FAFB] border border-[#00000008]  rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent  placeholder:text-[#2A2A2A]  text-[0.875rem] font-normal font-poppins"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Budget;
