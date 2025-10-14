import React from "react";

const ContractorSignup = () => {
  const handleSignupAsPro = () => {
    console.log("Signup as a Pro clicked");
    // Navigate to contractor signup page
  };

  const handleDownloadApp = () => {
    console.log("Download App clicked");
    // Handle app download
  };

  return (
    <div className="bg-[#F9FAFE] rounded-2xl p-6 shadow-sm border border-[#8D90922B]">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
        <div className="flex-1 mb-4 md:mb-0">
          <h2 className="text-xl font-medium text-secondary mb-2">
            Are You a Contractor?
          </h2>
          <p className="text-[#9CA3AF] text-xs font-poppins">
            Join our network of verified professionals and connect with
            customers in your area
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleSignupAsPro}
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-600 transition-colors shadow-lg font-poppins"
          >
            Signup as a Pro
          </button>
          <button
            onClick={handleDownloadApp}
            className="px-6 py-3 bg-[#6B7280] text-white rounded-lg font-semibold text-sm hover:bg-secondary-600 transition-colors shadow-lg font-poppins"
          >
            Download App
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContractorSignup;
