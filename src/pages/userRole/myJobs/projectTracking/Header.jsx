import React, { useMemo } from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { GoClock } from "react-icons/go";
import { FaRegCircle } from "react-icons/fa";

function Header() {
  // Mocked dynamic data (wire to API later)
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
    }),
    []
  );

  return (
    <>
      {/* Header top */}
      <div className="p-3 sm:p-4 md:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        {/* Title + subtitle */}
        <div>
          <h2 className="text-base sm:text-lg md:text-xl font-poppins font-semibold text-[#2A2A2A]">
            {data.job.title}
          </h2>
          <p className="mt-1 text-sm sm:text-[0.8125rem] text-[#9CA3AF]">
            {data.job.subtitle}
          </p>
        </div>

        {/* Status pill */}
        <div>
          <span className="rounded-full bg-[#1D4ED81A] text-[#1D4ED8] text-xs sm:text-sm font-medium px-3 py-1">
            {data.job.status}
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Project Progress */}
        <div className="bg-[#F9FAFE] rounded-[20px] p-4 sm:p-6 shadow-sm border border-[#2A2A2A08]">
          <p className="text-lg sm:text-xl font-poppins font-semibold text-[#2A2A2A] leading-[120%]">
            Project Progress
          </p>
          <p className="mt-3 text-sm sm:text-base font-semibold font-poppins text-[#6B7280] leading-[120%]">
            {data.progress.completed} of {data.progress.total} milestones
            completed
          </p>

          {/* Progress bar */}
          <div className="mt-6 h-2 sm:h-3 rounded-full bg-[#D9D9D975]">
            <div
              className="h-2 sm:h-3 rounded-full bg-[#1D4ED8]"
              style={{ width: `${data.progress.percent}%` }}
            />
          </div>

          {/* Timeline + statuses */}
          <div className="mt-4 flex flex-col md:flex-row md:justify-between gap-6">
            {/* Timeline */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-medium text-[#2A2A2A] mb-2">
                Project Timeline
              </p>
              {data.progress.timeline.map((m, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className={`h-4 w-4 grid place-items-center rounded-full ${
                      m.done ? "text-[#14CA74]" : "text-[#9CA3AF]"
                    }`}
                  >
                    <IoMdCheckmarkCircleOutline />
                  </span>
                  <span className="text-xs sm:text-sm text-[#2A2A2A] font-medium font-poppins leading-[18px]">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Statuses */}
            <div className="flex flex-col gap-3">
              {data.progress.statuses.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className={`h-4 w-4 grid place-items-center rounded-full ${
                      s.done ? "text-[#1D4ED8]" : "text-[#9CA3AF]"
                    }`}
                  >
                    {s.done ? <GoClock /> : <FaRegCircle />}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-medium font-poppins leading-[18px] ${
                      s.done ? "text-[#2A2A2A]" : "text-[#6B7280]"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contractor */}
        <div className="bg-[#F9FAFE] rounded-[20px] p-4 sm:p-6 shadow-sm border border-[#2A2A2A08]">
          <p className="text-lg sm:text-xl font-poppins font-semibold text-[#2A2A2A]">
            Contractor
          </p>

          <div className="mt-3 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D9D9D9] text-[#6B7280] text-sm font-semibold">
              {data.contractor.name[0]}
            </span>
            <div>
              <p className="text-sm sm:text-base font-semibold text-[#2A2A2A] font-poppins">
                {data.contractor.name}
              </p>
              <p className="text-xs sm:text-sm font-normal text-[#979797] font-poppins">
                {data.contractor.role}
              </p>
            </div>
          </div>

          <button className="mt-4 w-full rounded-[20px] border border-[#00000008] bg-[#FFFFFF] px-3 py-5 sm:px-4 sm:py-7 text-sm sm:text-base font-medium text-[#2A2A2A] hover:bg-[#F9FAFB]">
            Message Contractor
          </button>
        </div>
      </div>
    </>
  );
}

export default Header;
