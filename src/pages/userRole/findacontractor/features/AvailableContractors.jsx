import React, { useState } from "react";
import PostJobModal from "./PostJobModal";

const AvailableContractors = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const contractors = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      rating: 4.5,
      description:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      jobs: 89,
      responseTime: "2 Hours",
      distance: "2.3",
      isVerified: true,
      profileImage: null, // Will use placeholder
    },
    {
      id: 2,
      name: "Mike Wilson",
      email: "mike.wilson@company.com",
      rating: 4.8,
      description:
        "Expert electrician specializing in residential and commercial electrical systems.",
      jobs: 156,
      responseTime: "1 Hour",
      distance: "1.8",
      isVerified: true,
      profileImage: null,
    },
  ];

  const handleViewProfile = (contractorId) => {
    console.log("View profile for contractor:", contractorId);
    // Navigate to contractor profile
  };

  const handlePostJob = (contractorId) => {
    console.log("Post job for contractor:", contractorId);
    console.log("Setting modal open to true");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  console.log("AvailableContractors rendering, isModalOpen:", isModalOpen);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-medium text-secondary">
        Available Contractors
      </h2>

      <div className="space-y-4">
        {contractors.map((contractor) => (
          <div
            key={contractor.id}
            className="bg-[#F9FAFE] rounded-2xl p-6 shadow-sm border border-[#8D90922B]"
          >
            {/* Contractor Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                {/* Profile Image Placeholder */}
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {/* Name and Email */}
                <div>
                  <h3 className="text-lg font-medium text-secondary">
                    {contractor.name}
                  </h3>
                  <p className="text-xs text-[#9CA3AF] font-poppins">
                    {contractor.email}
                  </p>
                </div>

                {/* Verified Badge */}
                {contractor.isVerified && (
                  <span className="bg-[#05C16833] border border-[#05C16833] text-green-600 text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5  rounded-full bg-green-600"></div>
                    Verified
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1">
                <svg
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-semibold text-gray-900">
                  {contractor.rating}
                </span>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
              {/* Description */}
              <p className="flex w-full text-xs text-[#9CA3AF] font-poppins mb-4">
                {contractor.description}
              </p>

              {/* Stats */}
              <div className="flex flex-row w-full justify-between items-center gap-4 mb-4">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Jobs</p>
                  <p className="text-sm font-bold text-gray-900">
                    {contractor.jobs}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Response</p>
                  <p className="text-sm font-bold text-gray-900">
                    {contractor.responseTime}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Miles away</p>
                  <p className="text-sm font-bold text-gray-900">
                    {contractor.distance}
                  </p>
                </div>
              </div>
            </div>
            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={() => handleViewProfile(contractor.id)}
                className="px-6 py-2 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-600 transition-colors shadow-lg font-poppins"
              >
                View Profile
              </button>
              <button
                onClick={() => handlePostJob(contractor.id)}
                className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors"
              >
                Post a Job
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Post Job Modal */}
      <PostJobModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default AvailableContractors;
