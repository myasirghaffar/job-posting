import React, { useState } from "react";

const UserSchedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2021, 8, 2)); // September 2021
  const [selectedDate, setSelectedDate] = useState(2); // September 2nd selected
  const [isSyncEnabled, setIsSyncEnabled] = useState(true);

  // Calendar data for September 2021
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Calendar data - September 2021
  const calendarData = [
    // Week 1 (Aug 30 - Sep 5)
    {
      date: 30,
      month: "Aug",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 31,
      month: "Aug",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 1,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 2,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: true,
      isWorkDay: true,
      isMilestone: false,
      eventDots: [
        { color: "bg-green-500" },
        { color: "bg-blue-500" },
        { color: "bg-[#0095FF]" },
      ],
    },
    {
      date: 3,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: true,
      isWorkDay: true,
      isMilestone: false,
      eventDots: [{ color: "bg-blue-500" }, { color: "bg-blue-500" }],
    },
    {
      date: 4,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 5,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 2 (Sep 6 - Sep 12)
    {
      date: 6,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 7,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 8,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 9,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 10,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 11,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 12,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 3 (Sep 13 - Sep 19)
    {
      date: 13,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 14,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 15,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 16,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 17,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 18,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 19,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 4 (Sep 20 - Sep 26)
    {
      date: 20,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 21,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 22,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 23,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: true,
      isWorkDay: true,
      isMilestone: false,
      eventDots: [{ color: "bg-blue-500" }],
    },
    {
      date: 24,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 25,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 26,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 5 (Sep 27 - Oct 3)
    {
      date: 27,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 28,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 29,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 30,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 1,
      month: "Oct",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 2,
      month: "Oct",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
  ];

  const events = [
    {
      id: 1,
      time: "10:00-13:00",
      title: "Abc is schedule for 2nd September",
      description: "Start from screen 16",
      type: "work",
    },
  ];

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  return (
    <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden">
      {/* Left Panel - Calendar */}
      <div className="w-full lg:w-1/2 bg-white rounded-t-2xl lg:rounded-t-none lg:rounded-l-2xl p-4 lg:p-6 flex flex-col h-full">
        {/* Header */}
        <div className="mb-4 lg:mb-6">
          <h1 className="text-xl lg:text-xl font-medium text-secondary-500">
            My Schedule
          </h1>
        </div>
        <div className="flex flex-col items-center justify-between gap-10 bg-[#F9FAFB] rounded-2xl p-4 border border-[#2A2A2A08]">
          {/* Month Navigation */}
          <div className="flex items-center justify-between w-full">
            <button
              onClick={handlePrevMonth}
              className="p-2 border border-[#CED3DE] hover:bg-gray-100 rounded-xl transition-colors"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <h2 className="text-base lg:text-lg font-semibold text-gray-800">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={handleNextMonth}
              className="p-2 border border-[#CED3DE] hover:bg-gray-100 rounded-xl transition-colors"
            >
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="flex-1 w-full">
            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm xl:text-xl font-medium text-[#8F9BB3] font-poppins py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Dates */}
            <div className="grid grid-cols-7 gap-6">
              {calendarData.map((day, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    onClick={() => handleDateClick(day.date)}
                    className={`w-8 h-8 flex items-center justify-center cursor-pointer rounded-lg transition-colors ${
                      day.isCurrentMonth
                        ? selectedDate === day.date
                          ? "bg-blue-500 text-white"
                          : "hover:bg-gray-100 text-gray-800"
                        : "text-gray-300"
                    }`}
                  >
                    <span className="text-sm font-medium">{day.date}</span>
                  </div>
                  {day.isCurrentMonth && day.hasEvents && day.eventDots && (
                    <div className="flex gap-1 justify-center mt-1">
                      {day.eventDots.map((dot, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${dot.color} relative`}
                        >
                          <div className="absolute inset-0.5 bg-white rounded-full"></div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 lg:mt-6 flex justify-center gap-2 lg:gap-3">
            <button className="flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 bg-[#735BF2]/10 rounded-lg hover:bg-purple-200 transition-colors">
              <div className="w-3.5 h-3.5 rounded-full bg-[#735BF2] relative">
                <div className="absolute inset-1 bg-white rounded-full"></div>
              </div>
              <span className="text-xs text-secondary-500 font-medium">
                Has Events
              </span>
            </button>
            <button className="flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 bg-[#00B383]/10 rounded-lg hover:bg-green-200 transition-colors">
              <div className="w-3.5 h-3.5 rounded-full bg-[#00B383] relative">
                <div className="absolute inset-1 bg-white rounded-full"></div>
              </div>
              <span className="text-xs text-secondary-500 font-medium">
                Work Days
              </span>
            </button>
            <button className="flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 bg-[#0095FF]/10 rounded-lg hover:bg-blue-200 transition-colors">
              <div className="w-3.5 h-3.5 rounded-full bg-[#0095FF] relative">
                <div className="absolute inset-1 bg-white rounded-full"></div>
              </div>
              <span className="text-xs text-secondary-500 font-medium">
                Milestones
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel - Event Details */}
      <div className="w-full lg:w-1/2 bg-gray-50 rounded-b-2xl lg:rounded-b-none lg:rounded-r-2xl p-4 lg:p-6 flex flex-col gap-6 h-full">
        {/* Sync Toggle */}
        <div className="flex items-center justify-end mb-4">
          <span className="text-sm text-gray-600 mr-3">
            Sync to Personal Calendar
          </span>
          <button
            onClick={() => setIsSyncEnabled(!isSyncEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isSyncEnabled ? "bg-blue-500" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform relative ${
                isSyncEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            >
              {isSyncEnabled && (
                <div className="absolute inset-1 bg-blue-500 rounded-full"></div>
              )}
            </span>
          </button>
        </div>

        {/* Current Day Events Card */}
        <div className="bg-[#F9FAFB] border border-[#2A2A2A08] rounded-2xl p-6 h-full">
          <h3 className="text-lg lg:text-xl font-medium text-secondary-500 mb-4">
            Thursday, Sep 2
          </h3>

          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-start justify-between">
                <div className="flex flex-col items-start gap-3">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#00B383] relative">
                      <div className="absolute inset-1 bg-white rounded-full"></div>
                    </div>
                    <div className="text-xs text-[#2A2A2ACC] font-poppins mb-1 ">
                      {event.time}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-sm font-semibold font-poppins text-secondary-500 mb-1">
                      {event.title}
                    </div>
                    <div className="text-xs text-[#2A2A2ACC] font-poppins">
                      {event.description}
                    </div>
                  </div>
                </div>
                <button className="text-gray-600 hover:text-gray-600">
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
                      d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Events Card */}
        <div className="bg-[#F9FAFB] border border-[#2A2A2A08] rounded-2xl flex-1 flex flex-col p-6">
          <h3 className="text-lg lg:text-xl font-medium text-secondary-500 mb-4">
            Upcoming Events
          </h3>
          <div className="flex flex-col items-center justify-center flex-1 text-center bg-white drop-shadow-sm rounded-2xl p-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <svg
                width="25"
                height="25"
                viewBox="0 0 25 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_592_9948)">
                  <path
                    d="M18.8477 11.2305C19.387 11.2305 19.8242 10.7932 19.8242 10.2539C19.8242 9.71457 19.387 9.27734 18.8477 9.27734C18.3083 9.27734 17.8711 9.71457 17.8711 10.2539C17.8711 10.7932 18.3083 11.2305 18.8477 11.2305Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M21.0938 1.95312H19.8242V0.976562C19.8242 0.437207 19.387 0 18.8477 0C18.3083 0 17.8711 0.437207 17.8711 0.976562V1.95312H13.4277V0.976562C13.4277 0.437207 12.9905 0 12.4512 0C11.9118 0 11.4746 0.437207 11.4746 0.976562V1.95312H7.08008V0.976562C7.08008 0.437207 6.64287 0 6.10352 0C5.56416 0 5.12695 0.437207 5.12695 0.976562V1.95312H3.90625C1.75234 1.95312 0 3.70547 0 5.85938V21.0938C0 23.2477 1.75234 25 3.90625 25H11.377C11.9163 25 12.3535 24.5628 12.3535 24.0234C12.3535 23.4841 11.9163 23.0469 11.377 23.0469H3.90625C2.8293 23.0469 1.95312 22.1707 1.95312 21.0938V5.85938C1.95312 4.78242 2.8293 3.90625 3.90625 3.90625H5.12695V4.88281C5.12695 5.42217 5.56416 5.85938 6.10352 5.85938C6.64287 5.85938 7.08008 5.42217 7.08008 4.88281V3.90625H11.4746V4.88281C11.4746 5.42217 11.9118 5.85938 12.4512 5.85938C12.9905 5.85938 13.4277 5.42217 13.4277 4.88281V3.90625H17.8711V4.88281C17.8711 5.42217 18.3083 5.85938 18.8477 5.85938C19.387 5.85938 19.8242 5.42217 19.8242 4.88281V3.90625H21.0938C22.1707 3.90625 23.0469 4.78242 23.0469 5.85938V11.4258C23.0469 11.9651 23.4841 12.4023 24.0234 12.4023C24.5628 12.4023 25 11.9651 25 11.4258V5.85938C25 3.70547 23.2477 1.95312 21.0938 1.95312Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M19.0918 13.1836C15.834 13.1836 13.1836 15.834 13.1836 19.0918C13.1836 22.3496 15.834 25 19.0918 25C22.3496 25 25 22.3496 25 19.0918C25 15.834 22.3496 13.1836 19.0918 13.1836ZM19.0918 23.0469C16.911 23.0469 15.1367 21.2727 15.1367 19.0918C15.1367 16.9109 16.911 15.1367 19.0918 15.1367C21.2726 15.1367 23.0469 16.9109 23.0469 19.0918C23.0469 21.2727 21.2726 23.0469 19.0918 23.0469Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M20.5078 18.1152H20.0684V17.0898C20.0684 16.5505 19.6312 16.1133 19.0918 16.1133C18.5524 16.1133 18.1152 16.5505 18.1152 17.0898V19.0918C18.1152 19.6312 18.5524 20.0684 19.0918 20.0684H20.5078C21.0472 20.0684 21.4844 19.6312 21.4844 19.0918C21.4844 18.5524 21.0472 18.1152 20.5078 18.1152Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M14.5996 11.2305C15.1389 11.2305 15.5762 10.7932 15.5762 10.2539C15.5762 9.71457 15.1389 9.27734 14.5996 9.27734C14.0603 9.27734 13.623 9.71457 13.623 10.2539C13.623 10.7932 14.0603 11.2305 14.5996 11.2305Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M10.3516 15.4785C10.8909 15.4785 11.3281 15.0413 11.3281 14.502C11.3281 13.9626 10.8909 13.5254 10.3516 13.5254C9.81222 13.5254 9.375 13.9626 9.375 14.502C9.375 15.0413 9.81222 15.4785 10.3516 15.4785Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M6.10352 11.2305C6.64286 11.2305 7.08008 10.7932 7.08008 10.2539C7.08008 9.71457 6.64286 9.27734 6.10352 9.27734C5.56418 9.27734 5.12695 9.71457 5.12695 10.2539C5.12695 10.7932 5.56418 11.2305 6.10352 11.2305Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M6.10352 15.4785C6.64286 15.4785 7.08008 15.0413 7.08008 14.502C7.08008 13.9626 6.64286 13.5254 6.10352 13.5254C5.56418 13.5254 5.12695 13.9626 5.12695 14.502C5.12695 15.0413 5.56418 15.4785 6.10352 15.4785Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M6.10352 19.7266C6.64286 19.7266 7.08008 19.2893 7.08008 18.75C7.08008 18.2107 6.64286 17.7734 6.10352 17.7734C5.56418 17.7734 5.12695 18.2107 5.12695 18.75C5.12695 19.2893 5.56418 19.7266 6.10352 19.7266Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M10.3516 19.7266C10.8909 19.7266 11.3281 19.2893 11.3281 18.75C11.3281 18.2107 10.8909 17.7734 10.3516 17.7734C9.81222 17.7734 9.375 18.2107 9.375 18.75C9.375 19.2893 9.81222 19.7266 10.3516 19.7266Z"
                    fill="#A0A0A0"
                  />
                  <path
                    d="M10.3516 11.2305C10.8909 11.2305 11.3281 10.7932 11.3281 10.2539C11.3281 9.71457 10.8909 9.27734 10.3516 9.27734C9.81222 9.27734 9.375 9.71457 9.375 10.2539C9.375 10.7932 9.81222 11.2305 10.3516 11.2305Z"
                    fill="#A0A0A0"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_592_9948">
                    <rect width="25" height="25" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <p className="text-secondary-500 font-semibold text-sm">
              No Event Scheduled
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSchedule;
