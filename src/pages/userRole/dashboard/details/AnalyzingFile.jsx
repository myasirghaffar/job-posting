import React, { useState } from "react";
import {
  CameraIcon,
  LoaderIcon,
  LeftDirectionArrow,
} from "../../../../assets/icons/icons";
import { useNavigate } from "react-router-dom";

const AnalyzingFile = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0].name);
      navigate("analyzing");
    }
  };

  return (
    <div className="min-h-screen bg-primary-50 mt-2 p-3 sm:p-4 md:p-6 pb-6">
      {/* Page Title */}
      <div className="flex items-center gap-2 mb-4">
        <div onClick={() => navigate(-1)} className="cursor-pointer">
          <LeftDirectionArrow />
        </div>
        <h2 className="text-lg sm:text-xl font-medium text-gray-900">
          Room Scanner
        </h2>
      </div>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        <div className="w-full">
          <div className="flex flex-col bg-[#F9FAFB] rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
            {/* Heading */}
            <h2 className="text-[1rem] font-medium font-poppins text-[#2A2A2A] tracking-[-0.01em]">
              Analyzing
            </h2>

            {/* Card Section */}
            <div className="bg-gray-100 rounded-lg flex flex-col items-center justify-center py-12">
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full mb-4">
                <LoaderIcon className="w-6 h-6 text-blue-500 animate-spin" />
              </div>

              {/* Text */}
              <h3 className="text-base font-medium text-gray-800 mb-1">
                Analyzing Your Room
              </h3>
              <p className="text-[0.75rem] text-[#2A2A2A99] text-center font-normal font-poppins mb-6 leading-[18px]">
                Our AI is identifying products and <br /> furniture in your
                image...
              </p>

              {/* Progress Bar */}
              <div className="w-[280px] bg-[#6576A74A] rounded-[10px] h-3">
                <div className="bg-[#1D4ED8] h-3 w-[200px] rounded-[10px]"></div>
              </div>

              {/* Show file name after selection */}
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

export default AnalyzingFile;
