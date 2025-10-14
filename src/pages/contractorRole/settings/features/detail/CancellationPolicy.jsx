import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CancellationPolicy = () => {
  const navigate = useNavigate();
  const [isEnabled, setIsEnabled] = useState(true);
  const [timeWindow, setTimeWindow] = useState("24 hours");
  const [feeAmount, setFeeAmount] = useState("50");

  return (
    <div className="bg-white rounded-2xl  m-4 sm:m-6 lg:m-8 p-8 sm:p-6">
      <div className="max-w-none xl:max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          {/* Back Button */}
          <div className="mb-4">
            <button
              onClick={() => navigate('/contractor/settings')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 group"
            >
              <div className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:scale-105">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <span className="text-sm font-medium font-poppins hidden sm:block">Back to Settings</span>
            </button>
          </div>
          
          {/* Title */}
          <div className="flex items-center gap-4">
            <h1 className="text-[1.25rem] sm:text-[1.25rem] lg:text-[1.25rem] font-medium font-poppins text-gray-900">
              Set Cancellation Policy
            </h1>
            <div className="bg-[#DBEAFE] text-primary px-6 py-2 rounded-full text-sm font-medium">
              Active
            </div>
          </div>
        </div>

        {/* Top Row Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
          {/* Enable Cancellation Fees Card */}
          <div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start justify-between mb-6 gap-4">
              <div className="flex-1">
                <h2 className="text-[1.25rem] font-poppins  sm:text-lg font-medium text-gray-900 mb-2">
                  Enable Cancellation Fees
                </h2>
                <p className="text-gray-600 text-base font-normal font-poppins">
                  Turn on fees for last-minute cancellations
                </p>
                <h3 className="text-[1.125rem] mt-6 sm:text-base font-medium font-poppins text-gray-900 mb-2">
                  Cancellation Fees
                </h3>
                <p className="text-gray-600 text-base font-normal font-poppins">
                  Charge clients for cancellations within your time window
                </p>
              </div>
              <div className="flex-shrink-0">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={isEnabled}
                    onChange={(e) => setIsEnabled(e.target.checked)}
                  />
                  <div className="w-12 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white peer-checked:after:border-4 after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-transparent after:border-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary after:shadow-sm"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Time Window Card */}
          <div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6">
            <div className="mb-6">
              <h2 className="text-[1.25rem] sm:text-lg font-medium font-poppins text-gray-900 mb-2">
                Time Window
              </h2>
              <p className="text-gray-600 text-base font-poppins font-normal mb-4">
                Set when cancellation fees apply
              </p>
              <h3 className="text-base sm:text-base font-medium font-poppins text-gray-900 mb-3">
                Price Impact
              </h3>
              <div className="relative mb-3">
                <select
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                >
                  <option value="1 hour">1 hour</option>
                  <option value="2 hours">2 hours</option>
                  <option value="4 hours">4 hours</option>
                  <option value="8 hours">8 hours</option>
                  <option value="12 hours">12 hours</option>
                  <option value="24 hours">24 hours</option>
                  <option value="48 hours">48 hours</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-gray-600 text-base font-poppins font-normal">
                Fixed fee charged for last minute cancellation
              </p>
            </div>
          </div>
        </div>

        {/* Penalty Fee Amount Card */}
        <div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6 mb-6">
          <div className="mb-6">
            <h2 className="text-[1.25rem] sm:text-xl font-medium font-poppins text-gray-900 mb-2">
              Penalty Fee Amount
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-poppins mb-4">
              Set when cancellation fees apply
            </p>
            <h3 className="text-base font-medium font-poppins text-gray-900 mb-3">
              Fee Amount
            </h3>
            <div className="relative mb-3">
              <input
                type="number"
                value={feeAmount}
                onChange={(e) => setFeeAmount(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="50"
              />
            </div>
            <p className="text-gray-600 text-base mb-4 sm:text-base font-normal font-poppins">
              Fixed fee charged for last minute cancellation
            </p>
          </div>
        </div>

        {/* Policy Summary Card */}
        <div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6 mb-6">
          <h2 className="text-[1.25rem] sm:text-xl font-medium font-poppins text-gray-900 mb-3">
            Policy Summary
          </h2>
          <p className="text-gray-600 text-base mb-4 sm:text-base font-poppins">
            Clients will be charged ${feeAmount} for cancellations made within{" "}
            {timeWindow} of their scheduled booking.
          </p>
        </div>

        {/* Save Policy Button */}
        <div className="flex justify-center sm:justify-end">
          <button className="bg-primary hover:bg-blue-700 text-white px-6 sm:px-10 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-200 w-full sm:w-auto">
            Save Policy
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancellationPolicy;
