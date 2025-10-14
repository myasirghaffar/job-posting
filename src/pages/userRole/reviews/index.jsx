import React from "react";
import Reviews from "./features/Reviews";

const ReviewsPage = () => {
  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Top Section with Full Width Content */}
        <div className="w-full">
          <div className="w-full mt-5">
            <Reviews />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
