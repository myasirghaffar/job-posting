import React, { useState } from "react";
import DashboardCardsContainer from "./features/dashboardCard";
import BidListings from "./features/BidListings";
import BidDetail from "./features/BidDetail";

const BidManagement = () => {
  const [currentView, setCurrentView] = useState("list"); // "list" or "detail"
  const [selectedBid, setSelectedBid] = useState(null);

  const handleBidClick = (bid) => {
    setSelectedBid(bid);
    setCurrentView("detail");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setSelectedBid(null);
  };

  if (currentView === "detail") {
    return <BidDetail bidId={selectedBid?.id} onBack={handleBackToList} />;
  }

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
          <div className="w-full mt-8">
            <BidListings onBidClick={handleBidClick} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BidManagement;
