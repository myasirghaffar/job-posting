import React from "react";
import {
  MyJobIcon,
  MessageIcon,
  BidsIcon,
  RevenueIcon,
  ScanIcon,
  AddPrdIcon,
  QuickActionIcon1,
  QuickActionIcon2,
  QuickActionIcon3,
  QuickActionIcon4,
} from "../../../../assets/icons/icons";
import { useNavigate } from "react-router-dom";

const QuickAction = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Post New Job",
      description: "Create new Job Listing",
      icon: QuickActionIcon1,
      link: "/user/new-job",
    },
    {
      title: "My Job",
      description: "View & Manage Jobs",
      icon: QuickActionIcon2,
      link: "/user/my-jobs",
    },
    {
      title: "Messages",
      description: "Chat with Contractors",
      icon: QuickActionIcon3,
      link: "/user/message",
    },
    {
      title: "Contractors",
      description: "Track Earnings & Bills",
      icon: QuickActionIcon4,
      link: "/user/find-a-contractor",
    },
  ];

  // Handle card click navigation
  const handleCardClick = (link) => {
    navigate(link);
  };

  // Handle second icon click
  const handleIconClick2 = () => {
    alert("Second icon clicked!");
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        {/* Quick Actions Heading with Icons */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-medium text-gray-900">
            Quick Actions
          </h2>

          {/* Action Icons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate("/user/dashboard/room-scanner")}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <ScanIcon className="w-4 h-4 text-blue-600" />
            </button>
            <button
              onClick={handleIconClick2}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <AddPrdIcon className="w-4 h-4 text-blue-600" />
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <div
                key={index}
                onClick={() => handleCardClick(action.link)}
                className="bg-[#F9FAFE] rounded-2xl py-4 px-3 sm:py-6 sm:px-4 shadow-sm border border-blue-500 hover:shadow-md transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center space-x-3">
                  {/* Icon with circular background */}
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
                      <IconComponent className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                      {action.title}
                    </h3>
                    <p className="text-xs text-gray-500 whitespace-nowrap overflow-hidden text-ellipsis">
                      {action.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuickAction;
