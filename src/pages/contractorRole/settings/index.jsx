import React from "react";
import SettingsComponent from "./features/Settings";

const Settings = () => {
  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Header */}

        <div className="w-full">
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <p className="text-[1.25rem] sm:text-[1.25rem] font-medium text-gray-900 mb-2">
              Settings
            </p>
            <SettingsComponent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
