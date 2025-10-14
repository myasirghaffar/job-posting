import React from "react";
import DashboardCards from "../../../../components/JobPostingResuable/DashboardCards";
import { StudentIcon } from "../../../../assets/icons/icons";

// Dashboard Cards Container Component
const DashboardCardsContainer = () => {
  const cards = [
    {
      title: "Total Users",
      value: "2,847",
      icon: StudentIcon,
      iconColor: "text-blue-600 group-hover:text-white",
      iconBgColor: "bg-gray-100",
    },
    {
      title: "Active Users",
      value: "2,324",
      icon: StudentIcon,
      iconColor: "text-blue-600 group-hover:text-white",
      iconBgColor: "bg-gray-100",
    },
    {
      title: "New this Month",
      value: "184",
      icon: StudentIcon,
      iconColor: "text-blue-600 group-hover:text-white",
      iconBgColor: "bg-gray-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
