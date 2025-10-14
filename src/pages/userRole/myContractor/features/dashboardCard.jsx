import React from "react";
import DashboardCards from "../../../../components/JobPostingResuable/DashboardCards";
import {
  AvgRating,
  RevenueIcon,
  ActiveJobs,
  MyJobIcon,
} from "../../../../assets/icons/icons";

// Dashboard Cards Container Component
const DashboardCardsContainer = () => {
  const cards = [
    {
      title: "Total Contractor",
      value: "03",
      icon: MyJobIcon,
      iconColor: "text-blue-600 group-hover:text-white",
      iconBgColor: "bg-gray-100",
    },
    {
      title: "Completed Jobs",
      value: "06",
      icon: MyJobIcon,
      iconColor: "text-blue-600 group-hover:text-white",
      iconBgColor: "bg-gray-100",
    },
    {
      title: "Available Now",
      value: "02",
      icon: MyJobIcon,
      iconColor: "text-blue-600 group-hover:text-white",
      iconBgColor: "bg-gray-100",
    },
    {
      title: "Total Spends",
      value: "$15,420",
      icon: MyJobIcon,
      iconColor: "text-blue-600 group-hover:text-white",
      iconBgColor: "bg-gray-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className="transform transition-all duration-300 ease-in-out hover:translate-y-1 hover:shadow-lg"
        >
          <DashboardCards
            title={card.title}
            value={card.value}
            icon={card.icon}
            iconColor={card.iconColor}
            iconBgColor="bg-gray-100 group-hover:bg-white/20"
            className="group hover:bg-primary transition-all duration-300 ease-in-out cursor-pointer [&_.text-gray-600]:hover:text-white [&_.text-gray-900]:hover:text-white"
          />
        </div>
      ))}
    </div>
  );
};

export default DashboardCardsContainer;
