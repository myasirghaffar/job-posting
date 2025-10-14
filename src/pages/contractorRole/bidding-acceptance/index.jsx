import React from "react";

const BiddingAcceptance = () => {
  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Header */}
        <div className="w-full">
          <div className="bg-white rounded-[1.5rem] p-4 sm:p-6 shadow-sm">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Bidding & Acceptance
            </h1>
            <p className="text-gray-600">Manage your bids and acceptances</p>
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
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Bidding & Acceptance
              </h3>
              <p className="text-gray-600 mb-6">
                Track your bids and manage job acceptances
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiddingAcceptance;
