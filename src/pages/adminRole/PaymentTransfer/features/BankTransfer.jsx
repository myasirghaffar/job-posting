import React, { useState } from "react";
import DashboardCardsContainer from "./dashboardCard";
import BankTransferTable from "./BankTransferTable";

const BankTransfer = () => {
  const [currentView, setCurrentView] = useState("list"); // "list" or "detail"
  const [selectedBid, setSelectedBid] = useState(null);

  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Top Section with Full Width Content */}
        <div className="w-full">
          {/* Main Content - Full Width */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            {/* Welcome Card */}
            <div className="rounded-[1.5rem]">
              <DashboardCardsContainer />
            </div>
          </div>

          {/* Separate Pie Chart Block */}
          <div className="w-full mt-5">
            <BankTransferTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankTransfer;
