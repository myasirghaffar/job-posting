import React, { useState } from "react";
import { UploadFile } from "../../../../assets/icons/icons";

function ProjectImage() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files || []);
    setFiles((prev) => [...prev, ...newFiles]);
  };

  return (
    <div className=" gap-4">
      {/* Form Card */}
      <div className="bg-[#FFFFFF] rounded-[1.25rem] shadow-sm b border border-[#2A2A2A08] leading-[120%] ">
        <div className="px-8 py-6">
          <h1 className="text-[1.125rem] sm:text-[1.25rem] font-semibold font-poppins text-[#2A2A2A] mb-4 sm:mb-6">
            Project Images
          </h1>

          {/* Upload area */}
          <div className="">
            <label
              htmlFor="project-upload"
              className="flex flex-col items-center justify-center w-full h-[180px] sm:h-[220px] md:h-[260px] rounded-[16px] bg-[#F9FAFB] cursor-pointer transition-colors"
              style={{
                border: "1px dashed transparent",
                borderRadius: "16px",
                background: `
                  linear-gradient(#F9FAFB, #F9FAFB) padding-box,
                  repeating-linear-gradient(90deg, #00000036 0, #00000036 5px, transparent 5px, transparent 10px) border-box,
                  repeating-linear-gradient(0deg, #00000036 0, #00000036 5px, transparent 5px, transparent 10px) border-box
                `,
              }}
            >
              <div className="flex flex-col items-center justify-center text-center px-6">
                {/* Upload icon */}
                <span
                  className="flex items-center justify-center w-10 h-10 rounded-full text-[#1D4ED8] p-2 mb-3"
                  style={{ border: "1.16px solid #1D4ED840" }}
                >
                  <UploadFile />
                </span>
                <p className="text-[1rem] font-medium font-poppins text-[#2A2A2A] leading:[100%] mb-3 ">
                  Upload Here
                </p>
                <p className="text-[0.75rem] font-normal font-poppins text-[#2A2A2A99] leading:[100%] mb-2">
                  Click to select files or drag & drop
                </p>
                <p className="text-[0.75rem] font-normal font-poppins text-[#2A2A2A99] leading:[100%]">
                  Supported formats JPG PNG PDF(max 10mb)
                </p>
              </div>
              <input
                id="project-upload"
                type="file"
                multiple
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {/* Selected files preview (names only) */}
            {files.length > 0 && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="text-[12px] text-[#374151] bg-[#F9FAFB] border border-[#E5E7EB] rounded-[10px] px-3 py-2 truncate"
                    title={file.name}
                  >
                    {file.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex items-center justify-end gap-4 mt-5">
        <button
          type="button"
          className="px-3 md:px-5 py-2 md:py-3 rounded-[8.09px] bg-[#FFFFFF] border border-[#1D4ED814] text-[#6B7280] text-[1rem] font-medium shadow-sm hover:bg-[#F9FAFB]"
        >
          Save as Draft
        </button>
        <button
          type="button"
          className="px-4 md:px-7 py-2 md:py-3 rounded-[12px] bg-[#1D4ED8] text-white text-[14px] font-semibold hover:bg-[#1B46C5]"
          style={{ boxShadow: "0px 4px 18.6px 0px #00000040" }}
        >
          Post a Job
        </button>
      </div>
    </div>
  );
}

export default ProjectImage;
