import React from "react";
import { useNavigate } from "react-router-dom";

const ContractorProfile = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="min-h-screen bg-white rounded-2xl mt-2 sm:mt-3 p-3 sm:p-4 md:p-6 overflow-x-hidden">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          {/* Back Button */}
          <div className="mb-4">
            <button
              onClick={() => navigate("/contractor/settings")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 group"
            >
              <div className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:scale-105">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium font-poppins hidden sm:block">
                Back to Settings
              </span>
            </button>
          </div>

          {/* Title */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
            Profile
          </h1>
        </div>

        {/* Main Content Container with Yellow Background */}
        <div className="bg-[#F9FAFB] rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
          {/* Profile Information Card */}
          <div className="bg-[#F9FAFB] rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 relative">
            <div className="flex flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-4">
              {/* Avatar */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-full flex-shrink-0 mx-auto sm:mx-0"></div>

              {/* Profile Info */}
              <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                  Alice Johnson
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mb-2 break-all sm:break-normal">
                  alice.johnson@company.com
                </p>
                <div className="space-y-1 text-xs sm:text-sm text-gray-500">
                  <div className="flex items-center justify-center sm:justify-start space-x-1">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>4.5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Badge */}
            <div className="absolute top-2 sm:top-4 right-2 sm:right-4">
              <div className="bg-[#DBEAFE] text-primary px-2 sm:px-3 py-2 rounded-lg flex items-center space-x-1 text-xs sm:text-sm">
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="hidden sm:inline">Verified</span>
                <span className="sm:hidden">✓</span>
              </div>
            </div>
          </div>

          {/* Response Time Section - Below Profile */}
          <div className="mb-4 sm:mb-6 -mt-2 sm:-mt-4">
            <div className="flex items-center justify-center sm:justify-start space-x-1 text-xs sm:text-sm text-gray-500">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-center sm:text-left">
                Usually responds in 2 hours
              </span>
            </div>
          </div>

          {/* Service/Project Cards */}
          <div className="space-y-3 sm:space-y-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl shadow-sm p-3 sm:p-4"
              >
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  {/* Project Image */}
                  <div className="w-full sm:w-20 h-32 sm:h-20 flex-shrink-0 mx-auto sm:mx-0">
                    <img
                      src="/src/assets/images/pic-contractor.png"
                      alt="Contractor work"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>

                  {/* Project Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-800 my-1 sm:my-2">
                      Leftover Ceramic Tiles
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      Complete kitchen renovations and custom cabinet
                      installation
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Invite to Bid Button */}
        <div className="flex justify-center sm:justify-end">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto">
            Invite to Bid
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContractorProfile;
