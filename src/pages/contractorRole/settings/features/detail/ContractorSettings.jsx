import React, { useState } from "react";
import { IoIosNotifications } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const ContractorSettings = () => {
  const navigate = useNavigate();
  const [isEnabled, setIsEnabled] = useState(true);
  const [timeWindow, setTimeWindow] = useState("24 hours");
  const [feeAmount, setFeeAmount] = useState("50");

  // Notification preferences state
  const [pushNotifications, setPushNotifications] = useState(false);
  const [remoteService, setRemoteService] = useState(false);

  // Toggle functions
  const togglePushNotifications = () => {
    setPushNotifications(!pushNotifications);
  };

  const toggleRemoteService = () => {
    setRemoteService(!remoteService);
  };
  return (
    <div className="bg-white rounded-2xl  m-4 sm:m-6 lg:m-8 p-8 sm:p-6">
      <div className="max-w-none xl:max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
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
          <h1 className="text-[1.25rem] sm:text-[1.25rem] lg:text-[1.25rem] font-medium font-poppins text-gray-900">
            Settings
          </h1>
        </div>

        {/* Top Row Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
          {/* Profile Card */}
          <div className="bg-[#F9FAFB] rounded-lg p-6 h-full">
            {/* Profile Header Section */}
            <div className="relative mb-6">
              <div className="flex items-start space-x-4">
                {/* Avatar */}
                <div className="w-16 h-16 bg-gray-300 rounded-full flex-shrink-0"></div>

                {/* Profile Info */}
                <div className="flex-1">
                  <h2 className="text-lg font-bold text-gray-900 mb-1">
                    Alice Johnson
                  </h2>
                  <p className="text-gray-600 text-sm mb-1">
                    alice.johnson@company.com
                  </p>
                  <p className="text-gray-600 text-sm mb-3">
                    +1 (555) 123-4567
                  </p>
                  <div className="flex items-center space-x-1">
                    <svg
                      className="w-4 h-4 text-gray-600"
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
                    <span className="text-gray-600 text-sm">
                      Usually responds in 2 hours
                    </span>
                  </div>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="absolute top-0 right-0">
                <div className="bg-[#DBEAFE] text-primary px-3 py-2 rounded-lg flex items-center space-x-1 text-sm font-bold">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Verified</span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-300 mb-4"></div>

            {/* Action Items */}
            <div className="space-y-0">
              {/* Edit Profile */}
              <div className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-200 rounded-lg px-2 -mx-2">
                <div className="flex items-center space-x-3">
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  <span className="text-gray-900 font-medium">
                    Edit Profile
                  </span>
                </div>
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
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-300"></div>

              {/* Change Password */}
              <div className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-200 rounded-lg px-2 -mx-2">
                <div className="flex items-center space-x-3">
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <span className="text-gray-900 font-medium">
                    Change Password
                  </span>
                </div>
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
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Payment Methods Card */}
          <div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6">
            {/* Header */}
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-gray-900">
                Payment Methods
              </h2>
            </div>

            {/* Payment Methods List */}
            <div className="space-y-3 mb-6">
              {/* Visa Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">Visa •••• 4242</p>
                    <div className="mt-1">
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                        Default
                      </span>
                    </div>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>

              {/* Mastercard */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">
                      Mastercard •••• 8888
                    </p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add Payment Method Button */}
            <button className="w-full bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-center space-x-2 hover:bg-gray-50 transition-colors">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              <span className="text-gray-900 font-medium">
                Add Payment Method
              </span>
            </button>
          </div>
        </div>

        {/* Notification Preferences Card */}
        <div className="bg-[#F9FAFB] rounded-lg shadow-sm p-6 mb-6">
          {/* Header */}
          <div className="flex items-center mb-6">
            <div className="w-8 h-8  rounded-2xl flex items-center justify-center mr-3">
              <IoIosNotifications className="text-primary" size={20} />
            </div>
            <h2 className="text-lg font-bold text-gray-900">
              Notification Preferences
            </h2>
          </div>

          {/* Notification Settings */}
          <div className="space-y-6">
            {/* Push Notifications */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-gray-900 font-medium mb-1">
                  Push Notifications
                </h3>
                <p className="text-gray-600 text-sm">
                  Receive notifications on your device
                </p>
              </div>
              <div className="flex-shrink-0">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={pushNotifications}
                    onChange={togglePushNotifications}
                  />
                  <div
                    className={`w-12 h-6 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white peer-checked:after:border-4 after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-transparent after:border-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-sm ${
                      pushNotifications ? "bg-primary" : "bg-gray-300"
                    }`}
                  ></div>
                </label>
              </div>
            </div>

            {/* Enable Remote Service */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-gray-900 font-medium mb-1">
                  Enable Remote Service
                </h3>
                <p className="text-gray-600 text-sm">
                  Receive updates via email
                </p>
              </div>
              <div className="flex-shrink-0">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={remoteService}
                    onChange={toggleRemoteService}
                  />
                  <div
                    className={`w-12 h-6 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white peer-checked:after:border-4 after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-transparent after:border-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-sm ${
                      remoteService ? "bg-primary" : "bg-gray-300"
                    }`}
                  ></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractorSettings;
