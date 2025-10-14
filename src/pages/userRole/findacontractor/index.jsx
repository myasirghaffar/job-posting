import React from "react";
import AvailableContractors from "./features/AvailableContractors";
import ContractorSignup from "./features/ContractorSignup";
import FindContractorSearch from "./features/FindContractorSearch";

const FindAContractor = () => {
  return (
    <>
      <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
        <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full bg-white rounded-[1.5rem] p-4 sm:p-6 shadow-sm">
          {/* Top Section with Full Width Content */}
          <div className="w-full">
            {/* Main Content - Full Width */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              {/* Dashboard Cards */}
              <FindContractorSearch />
              <AvailableContractors />
              <ContractorSignup />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FindAContractor;
