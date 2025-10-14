const DashboardCards = ({
  title,
  value,
  icon: Icon,
  iconColor = "text-blue-600",
  iconBgColor = "bg-gray-100",
  className = "",
  height = "auto",
}) => {
  return (
    <div
      className={`bg-white rounded-xl p-4 sm:p-5 md:p-6 lg:p-7 shadow-sm border border-gray-150 ${className}`}
      style={{
        height: height === "auto" ? "auto" : height,
      }}
    >
      <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
        {/* Icon on the left */}
        {Icon && (
          <div
            className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full ${iconBgColor} flex items-center justify-center flex-shrink-0`}
          >
            <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${iconColor}`} />
          </div>
        )}

        {/* Content on the right */}
        <div className="flex flex-col">
          <h3 className="text-gray-600 font-poppins text-[10px] sm:text-[11px] md:text-xs font-medium mb-0.5 sm:mb-1">
            {title}
          </h3>
          <div className="text-[0.875rem] sm:text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] font-poppins font-medium text-gray-900">
            {value}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;
