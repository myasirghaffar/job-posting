import React, { useState } from "react";

import ChangeOrderReview from "./features/ChangeOrderReview";

const PostNewJob = () => {
  return (
    <>
      <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 overflow-x-hidden">
        <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
          {/* Top Section with Full Width Content */}
          <div className="w-full">
            {/* Main Content - Full Width */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              {/* Dashboard Cards */}
              <div className="rounded-[1.5rem]">
                <ChangeOrderReview />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PostNewJob;
