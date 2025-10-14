import React from "react";

const BrowseJobs = () => {
  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Header */}
        <div className="w-full">
          <div className="bg-white rounded-[1.5rem] p-4 sm:p-6 shadow-sm">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Browse Jobs
            </h1>
            <p className="text-gray-600">Find and apply for available jobs</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full">
          <div className="bg-white rounded-[1.5rem] p-4 sm:p-6 shadow-sm">
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Browse Available Jobs
              </h3>
              <p className="text-gray-600 mb-6">
                Find jobs that match your skills and availability
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseJobs;
