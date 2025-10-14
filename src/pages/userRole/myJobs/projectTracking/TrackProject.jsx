import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileUploadedIcon,
  LeftDirectionArrow,
  UploadFile,
} from "../../../../assets/icons/icons";
import img from "../../../../assets/images/updateImg.png";

import Header from "./Header";

export default function TrackProject() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Overview");
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files || []).map((file, index) => ({
      id: Date.now() + index, // unique id
      title: file.name, // show file name
      status: "Just uploaded", // or format a timestamp
      raw: file, // keep original file if needed
    }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const data = useMemo(
    () => ({
      job: {
        title: "Kitchen Renovation",
        status: "In Progress",
        subtitle:
          "Complete kitchen remodel including cabinets, countertops, and appliances.",
      },
      progress: {
        completed: 2,
        total: 5,
        percent: 40,
        timeline: [
          { label: "Quote Accepted", done: true },
          { label: "Work Started", done: true },
          { label: "Work Started", done: true },
        ],
        statuses: [
          { label: "In Progress", done: true },
          { label: "Completed", done: false },
        ],
      },
      contractor: {
        name: "Alice Johnson",
        role: "Lead Contractor",
      },
      payments: {
        total: 18500,
        paid: 0,
        remaining: 18500,
      },
      activity: [
        {
          id: 1,
          text: "Project Started! Demolition is complete and we're ahead of the schedule",
          date: "2/4/2023",
        },
        {
          id: 2,
          text: "Project Started! Demolition is complete and we're ahead of schedule",
          date: "2/4/2023",
        },
      ],
      milestones: [
        {
          id: 1,
          title: "Project Kickoff & Planning",
          status: "Completed",
          description: "Remove old cabinets, appliances and prepare workspace",
          due: "2/2/2023",
          completed: "2/2/2023",
          estimatedCost: "$18,500.00",
        },
        {
          id: 2,
          title: "Demolition & Preparation",
          status: "Completed",
          description: "Remove old cabinets, appliances and prepare workspace",
          due: "2/2/2023",
          completed: "2/2/2023",
          estimatedCost: "$18,500.00",
        },
        {
          id: 3,
          title: "Project Kickoff & Planning",
          status: "Completed",
          description: "Remove old cabinets, appliances and prepare workspace",
          due: "2/2/2023",
          completed: "2/2/2023",
          estimatedCost: "$18,500.00",
        },
      ],
      updates: [
        {
          id: 1,
          name: "Alice Johnson",
          mail: "alice.johnson@company.com",
          date: "2/4/2024",
          description:
            "Project started! Demolition is completed and we’re ahead of schedule",
        },
        {
          id: 2,
          name: "Alice Johnson",
          mail: "alice.johnson@company.com",
          date: "2/4/2024",
          description:
            "Project started! Demolition is completed and we’re ahead of schedule",
          images: [img, img], // ✅ multiple images
        },
        {
          id: 3,
          name: "Alice Johnson",
          mail: "alice.johnson@company.com",
          dateHeading: "Milestone",
          date: "2/4/2024",
          description:
            "Project started! Demolition is completed and we’re ahead of schedule",
        },
      ],
      fileData: [
        { id: 1, title: "Material list.xlsx", status: "Uploaded 2 days ago" },
        { id: 2, title: "Material list.xlsx", status: "Uploaded 2 days ago" },
      ],
    }),
    []
  );
  const tabs = ["Overview", "Milestones", "Updates", "Files"];

  const currency = (n) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD" });

  return (
    <div className="min-h-screen rounded-[1.25rem] border border-[#8D90922B] bg-primary-50 mt-3 p-3 sm:p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4">
        <div onClick={() => navigate(-1)} className="cursor-pointer">
          <LeftDirectionArrow />
        </div>
        <h2 className="text-lg sm:text-xl font-medium text-gray-900">
          Project Tracking
        </h2>
      </div>
      <div className="flex flex-col bg-[#F9FAFB] rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
        <Header />

        {/* Tab nav */}
        <div className="w-full flex flex-wrap gap-2 bg-gray-100 py-2 px-2 sm:px-3 rounded-2xl shadow-sm">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-3 sm:px-4 py-2 sm:py-3 rounded-md text-xs sm:text-[0.7719rem] font-medium font-poppins transition-colors ${
                activeTab === t
                  ? "bg-[#1D4ED8] text-white border border-[#00000008]"
                  : "bg-white text-[#111827]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "Overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left column */}
            <div className="space-y-4">
              {/* Payment Summary */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#2A2A2A0D]">
                <p className="text-[1.25rem] font-poppins font-semibold text-[#2A2A2A] leading-[120%] ">
                  Payment Summary
                </p>
                <div className="mt-3 space-y-2 text-[0.8125rem]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#2A2A2ACC] text-[0.75rem] font-normal font-poppins ">
                      Total Project Value
                    </span>
                    <span className="text-[#111827]">
                      {currency(data.payments.total)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#2A2A2A] text-[0.8125rem] font-medium font-poppins ">
                      Amount Paid
                    </span>
                    <span className="text-[#1D4ED8] font-medium">
                      {currency(data.payments.paid)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#2A2A2ACC] text-[0.75rem] font-normal font-poppins ">
                      Remaining Balance
                    </span>
                    <span className="text-[#111827]">
                      {currency(data.payments.remaining)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              {/* Recent Activity */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#2A2A2A0D]">
                <p className="text-[1.25rem] font-poppins font-semibold text-[#2A2A2A] leading-[120%] ">
                  Recent Activity
                </p>
                <div className="mt-3 space-y-4">
                  {data.activity.map((a) => (
                    <div key={a.id} className="flex gap-3">
                      {/* Text */}
                      <div className="flex-1">
                        <p className="text-[0.8125rem] text-[#111827] leading-relaxed">
                          • {a.text}
                        </p>
                      </div>

                      {/* Date */}
                      <div className="shrink-0 w-20 mt-5">
                        <span className="text-[#2A2A2ACC] text-[0.625rem] font-normal font-poppins">
                          {a.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Milestones" && (
          <div className="overflow-x-auto">
            {data.milestones.map((job) => (
              <div
                key={job.id}
                className="bg-[#F9FAFE] rounded-[1.25rem] p-3 sm:p-4 md:p-6 mt-6 shadow-sm border border-[#8D90922B] "
              >
                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-start mb-3 sm:mb-6">
                  <div className="flex items-center justify-between w-full">
                    <h3 className="text-base sm:text-lg font-poppins font-medium text-gray-900">
                      {job.title}
                    </h3>
                    <span className="bg-[#1D4ED81A] text-[#1D4ED8] text-xs font-medium px-2 sm:px-2.5 py-0.5 rounded-full">
                      {job.status}
                    </span>
                  </div>
                </div>

                {/* Job Details */}
                <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 mb-3 sm:mb-6">
                  {/* Left Section - Description */}
                  <div className="flex-1 xl:flex-[2]">
                    <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                      Description
                    </p>
                    <p className="text-xs sm:text-[0.75rem] text-[#9CA3AF] font-normal w-[18rem] ">
                      {job.description}
                    </p>
                  </div>

                  {/* Right Section - Days, Location, Amount */}
                  <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 lg:gap-16 xl:gap-20 justify-start items-start">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-[#2A2A2AC7] mb-1">
                        Due
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-blue-600">
                        {job.due}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-[#2A2A2AC7] mb-1">
                        Completed
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-blue-600">
                        {job.completed}
                      </p>
                    </div>

                    <div className="pt-2 sm:pt-3 border-t sm:border-t-0 sm:border-l border-gray-100 sm:pl-6">
                      <p className="text-base sm:text-lg font-medium text-[#1D4ED8]">
                        {job.estimatedCost}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="inline-block bg-[#FFFFFF] border border-[#00000008] cursor-pointer hover:bg-[#F9FAFE] rounded-[0.9375rem] px-4 py-2">
                  Approve & Release Payment
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Updates" && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#2A2A2A0D]">
            <div className="space-y-4">
              {data.updates.map((job) => (
                <div
                  key={job.id}
                  className="bg-[#F9FAFE] rounded-[1.25rem] p-3 sm:p-4 md:p-6 mt-6 shadow-sm border border-[#8D90922B] "
                >
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center  justify-between mb-3 sm:mb-6">
                    <div className="mt-3 flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D9D9D9] text-[#6B7280] text-sm font-semibold">
                        {job.name[0]}
                      </span>
                      <div>
                        <p className="text-[0.875rem] font-semibold text-[#2A2A2A]  font-poppins ">
                          {job.name}
                        </p>
                        <p className="text-[0.625rem] font-normal text-[#979797]  font-poppins ">
                          {job.mail}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className=" text-[#2A2A2A] text-[0.5625rem] font-normal font-poppins ">
                        {job.dateHeading}
                      </span>
                      <span className=" text-[#2A2A2ACC] text-[0.625rem] font-normal font-poppins ">
                        {job.date}
                      </span>
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 mb-3 sm:mb-6">
                    {/* Left Section - Description */}
                    <div className="flex-1 xl:flex-[2]">
                      <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
                        Description
                      </p>
                      <p className="text-xs sm:text-[0.75rem] text-[#9CA3AF] font-normal w-full sm:w-[18rem]">
                        {job.description}
                      </p>
                    </div>
                    <div className="flex">{job.img}</div>
                  </div>

                  {job.images && job.images.length > 0 && (
                    <div className="mt-3 flex gap-3 flex-wrap">
                      {job.images.map((src, idx) => (
                        <img
                          key={idx}
                          src={src}
                          alt={`Job ${job.id} preview ${idx + 1}`}
                          className="rounded-lg w-full sm:w-auto max-w-[10.625rem] h-auto object-cover"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Files" && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#2A2A2A0D]">
            <div className="grid grid-cols-1 gap-3">
              {/* Upload area */}
              <div className="w-full">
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
                    <span className="flex items-center justify-center w-[3.5rem] h-[3.5rem] rounded-full text-[#1D4ED8] p-2 mb-4 border border-[#1D4ED840]">
                      <UploadFile className="w-[2.1875rem] h-[2.1875rem]" />
                    </span>

                    <p className="text-[1rem] font-medium font-poppins text-[#2A2A2A] leading-[100%] mb-6">
                      Upload File
                    </p>
                    <p className="text-[0.75rem] font-normal font-poppins text-[#2A2A2A99] leading-[100%] mb-2">
                      Click to select files or drag & drop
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
              </div>

              {/* Static uploaded files list */}
              {/* Combined uploaded files list */}
              <div className="mt-6 space-y-3">
                {[...data.fileData, ...files].map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between bg-[#F9FAFB] px-4 py-3 rounded-xl border border-[#E5E7EB]"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#2A2A2A]">
                        {file.title}
                      </p>
                      <p className="text-xs text-[#9CA3AF]">{file.status}</p>
                    </div>
                    <FileUploadedIcon className="w-5 h-5 text-[#1D4ED8]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
