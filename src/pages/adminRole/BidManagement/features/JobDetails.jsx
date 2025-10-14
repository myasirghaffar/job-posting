import React from "react";

const JobDetails = ({ bidData }) => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B]">
        <h3 className="text-xl font-medium text-secondary mb-2">
          Job Information
        </h3>
        <p className="text-[#9CA3AF] text-xs font-normal mb-6">
          Detail of the Job this bid is for
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div>
            <label className="block text-secondary/78 text-xs font-normal mb-1">
              Job Title
            </label>
            <div className="text-primary hover:text-primary-600 cursor-pointer font-medium text-sm">
              {bidData.jobTitle || "Kitchen Renovation Project"}
            </div>
          </div>

          <div>
            <label className="block text-secondary/78 text-xs font-normal mb-1">
              Client
            </label>
            <div className="text-primary hover:text-primary-600 cursor-pointer font-medium text-sm">
              {bidData.clientName || "John Smith"}
            </div>
          </div>

          <div>
            <label className="block text-secondary/78 text-xs font-normal mb-1">
              Budget Range
            </label>
            <div className="text-primary hover:text-primary-600 cursor-pointer font-medium text-sm">
              {bidData.budgetRange || "$1500 - $1200"}
            </div>
          </div>
          <div>
            <label className="block text-secondary/78 text-xs font-normal mb-1">
              Category
            </label>
            <div className="text-primary hover:text-primary-600 cursor-pointer font-medium text-sm">
              {bidData.category || "Construction/Remodeling"}
            </div>
          </div>

          <div>
            <label className="block text-secondary/78 text-xs font-normal mb-1">
              Location
            </label>
            <div className="text-primary hover:text-primary-600 cursor-pointer font-medium text-sm">
              {bidData.location || "Austin, TX"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
