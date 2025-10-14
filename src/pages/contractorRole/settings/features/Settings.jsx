import React from 'react'
import { useNavigate } from 'react-router-dom'

const Settings = () => {
  const navigate = useNavigate();

  const settingsOptions = [
    {
      id: 1,
      title: "Public Contractor Profile",
      path: "/contractor/settings/contractor-profile"
    },
    {
      id: 2,
      title: "Contractor Settings",
      path: "/contractor/settings/contractor-settings"
    },
    {
      id: 3,
      title: "Cancellation Policy",
      path: "/contractor/settings/cancellation-policy"
    },
    {
      id: 4,
      title: "Service Area Settings",
      path: "/contractor/settings/service-area"
    },
    {
      id: 5,
      title: "Notifications Center",
      path: "/contractor/settings/notifications"
    },
    {
      id: 6,
      title: "Live Availability",
      path: "/contractor/settings/live-availability"
    }
  ];

  const handleOptionClick = (path) => {
    navigate(path);
  };

  return (
    <div className="w-full">
      <div className="bg-[#F9FAFB] rounded-2xl p-4 sm:p-6 shadow-sm">
        {/* Settings Options */}
        <div className="space-y-3">
          {settingsOptions.map((option) => (
            <div
              key={option.id}
              onClick={() => handleOptionClick(option.path)}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 hover:bg-gray-50 transition-colors duration-200 cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="sm:text-sm font-normal font-poppins text-gray-900 group-hover:text-gray-700 transition-colors">
                    {option.title}
                  </h3>
                </div>
                <div className="flex-shrink-0">
                  <svg 
                    className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d="M9 5l7 7-7 7" 
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Settings
