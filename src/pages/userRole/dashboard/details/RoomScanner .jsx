import React, { useState } from "react";
import { CameraIcon } from "../../../../assets/icons/icons";
import { useNavigate } from "react-router-dom";

const RoomScanner = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0].name);

      // Redirect after selecting file
      navigate("/user/dashboard/analyzing"); // 👉 replace with your actual path
    }
  };

  return (
    <div className="min-h-screen bg-primary-50 mt-2 p-3 sm:p-4 md:p-6 pb-6">
      {/* Page Title */}
      <h2 className="text-lg sm:text-xl mb-4 font-medium text-gray-900">
        Room Scanner
      </h2>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        <div className="w-full">
          <div className="flex flex-col bg-[#F9FAFB] rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
            {/* Heading */}
            <h2 className="text-[1rem] font-medium font-poppins text-[#2A2A2A] tracking-[-0.01em]">
              Use Camera
            </h2>

            {/* Card Section */}
            <div className="bg-gray-100 rounded-lg flex flex-col items-center justify-center py-12">
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full border border-blue-400 bg-white mb-4">
                <CameraIcon className="w-6 h-6 text-blue-500" />
              </div>

              {/* Text */}
              <h3 className="text-base font-medium text-gray-800 mb-1">
                Use Camera
              </h3>
              <p className="text-[0.75rem] text-[#2A2A2A99] text-center font-normal font-poppins mb-6">
                Choose a photo from your device to scan <br /> for products
              </p>

              {/* Button */}
              <label className="px-20 py-4 bg-[#1D4ED8] text-white rounded-[10px] cursor-pointer hover:bg-blue-700 font-poppins font-semibold text-[12px]">
                Choose File
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>

              {/* Show file name */}
              {selectedFile && (
                <p className="mt-3 text-sm text-gray-600 font-poppins">
                  ✅ {selectedFile} selected
                </p>
              )}
            </div>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomScanner;
