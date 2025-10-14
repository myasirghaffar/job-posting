import React, { useState } from "react";
import Timeline from "./progress/Timeline";
import StatusUpdate from "./progress/StatusUpdate";
import AdminControl from "./progress/AdminControl";

function Layout() {
  const [activeTab, setActiveTab] = useState("tab1");
  const [status, setStatus] = useState("completed");
  const [hideControl, setHideControl] = useState(false);

  // Dynamic styles for field container (bg + border) so only the field is colored
  const statusFieldClasses = {
    completed: "bg-[#05C16833] border border-[#05C16833]",
    "in-progress": "bg-[#FEF9C2] border border-[#F5A50B33]",
    pending: "bg-[#8D909233] border border-[#8D909233]",
  };

  // Text color for the select value and icon
  const statusTextClasses = {
    completed: "text-[#14CA74]",
    "in-progress": "text-[#894B00]",
    pending: "text-[#8D9092]",
  };

  const tabs = [
    { id: "tab1", label: "Timeline View" },
    { id: "tab2", label: "Status Updates" },
    { id: "tab3", label: "Admin Controls" },
  ];

  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#8D90922B]">
      {/* Tabs Row */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Tabs Section (Left) */}
        <div className="flex flex-col lg:flex-row gap-4 bg-[#F9FAFB] border border-[#2A2A2A08] rounded-[20px] p-3">
          {/* border: 1px solid #2A2A2A08 border- 1px radius: 20px */}
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-row text-[12px] font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-[#1D4ED8] border border-[#00000008] rounded-[8.82px] text-[0.875rem] text-[#FFFFFF] px-6 py-4"
                  : "bg-[#FFFFFF] border border-[#00000008] rounded-[8.82px] text-[0.875rem] text-[#2A2A2A] px-6 py-4"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Side: Dropdown + Close Button */}
        {activeTab === "tab3" && !hideControl && (
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            {/* Dropdown (field-only color) */}
            <div
              className={`${statusFieldClasses[status]} w-full sm:w-auto rounded-[2.92px] px-2 py-1 relative`}
            >
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={`${statusTextClasses[status]} bg-transparent border-0 outline-none text-[1rem] w-full appearance-none pr-8`}
              >
                <option value="completed">• Completed</option>
                <option value="in-progress">• In Progress</option>
                <option value="pending">• Pending</option>
              </select>
              {/* Caret icon */}
              <svg
                className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${statusTextClasses[status]}`}
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Close Button */}
            <button className="bg-[#EA1926] rounded-[4.11px] px-5 py-3 gap-[11px] shadow-[1.03px_1.03px_1.03px_0px_#10193466] font-medium font-poppins text-[0.75rem] text-[#FFFFFF] w-full sm:w-auto">
              Close Job
            </button>
          </div>
        )}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {/* Timeline */}
        {activeTab === "tab1" && (
          <div className="flex flex-col gap-6">
            <Timeline
              Heading={"Kitchen Renovation Project"}
              number={"WO-001"}
            />
            <Timeline Heading={"HVAC System Installation"} number={"WO-002"} />
            <Timeline Heading={"Bathroom Plumbing Repair"} number={"WO-003"} />
          </div>
        )}

        {/* Status Updates */}
        {activeTab === "tab2" && (
          <div className="flex flex-col gap-6">
            <StatusUpdate
              Title={"Kitchen Renovation Project"}
              StatusBy={"Alex Rodriguez • 2 hours ago"}
              Detail={"Completed plumbing and electrical rough-in work"}
            />
            <StatusUpdate
              Title={"HVAC System Installation"}
              StatusBy={"Sophie Chen • 5 hours ago"}
              Detail={"Submitted unit installation for client inspection"}
            />
            <StatusUpdate
              Title={"Bathroom Plumbing Repair"}
              StatusBy={"Maria Garcia • 1 day ago"}
              Detail={
                "Project marked as completed - all fixtures tested and working"
              }
            />
          </div>
        )}

        {/* Admin Controls */}
        {activeTab === "tab3" && (
          <div>
            <AdminControl setHideControl={setHideControl} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Layout;
