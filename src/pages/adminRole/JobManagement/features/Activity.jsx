import React from "react";

const Activity = ({ jobData }) => {
  const activities = [
    {
      id: 1,
      user: "John Smith",
      timestamp: "2024-06-01 2:30 PM",
      message:
        "I've uploaded the kitchen layout plans. Please review and let me know if you have any questions.",
    },
    {
      id: 2,
      user: "John Smith",
      timestamp: "2024-06-01 2:30 PM",
      message:
        "I've uploaded the kitchen layout plans. Please review and let me know if you have any questions.",
    },
    {
      id: 3,
      user: "John Smith",
      timestamp: "2024-06-01 2:30 PM",
      message:
        "I've uploaded the kitchen layout plans. Please review and let me know if you have any questions.",
    },
    {
      id: 4,
      user: "John Smith",
      timestamp: "2024-06-01 2:30 PM",
      message:
        "I've uploaded the kitchen layout plans. Please review and let me know if you have any questions.",
    },
    {
      id: 5,
      user: "John Smith",
      timestamp: "2024-06-01 2:30 PM",
      message:
        "I've uploaded the kitchen layout plans. Please review and let me know if you have any questions.",
    },
    {
      id: 6,
      user: "John Smith",
      timestamp: "2024-06-01 2:30 PM",
      message:
        "I've uploaded the kitchen layout plans. Please review and let me know if you have any questions.",
    },
  ];

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-medium text-secondary mb-2">
          Activity Timeline
        </h3>
        <p className="text-[#2A2A2AB0] text-sm font-normal">
          Recent activity and messages for this job
        </p>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="bg-white rounded-3xl p-6 border border-[#8D90922B]"
            style={{ boxShadow: "0px 10px 10px 0px #0000000D" }}
          >
            <div className="flex items-start gap-4">
              {/* User Avatar */}
              <div className="w-10 h-10 bg-[#D9D9D9] rounded-full flex items-center justify-center flex-shrink-0"></div>

              {/* Activity Content */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="text-sm font-semibold text-secondary">
                    {activity.user}
                  </h4>
                  <span className="text-[#979797] text-xs font-normal">
                    {activity.timestamp}
                  </span>
                </div>
                <p className="text-[#979797] text-[0.8125rem] font-normal leading-relaxed">
                  {activity.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Activity;
