import React from "react";

const ScheduleAvailability = () => {
  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Header */}
        <div className="w-full">
          <div className="bg-white rounded-[1.5rem] p-4 sm:p-6 shadow-sm">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Scheduling & Availability
            </h1>
            <p className="text-gray-600">
              Manage your schedule and availability
            </p>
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
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Scheduling & Availability
              </h3>
              <p className="text-gray-600 mb-6">
                Set your working hours and availability
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleAvailability;
