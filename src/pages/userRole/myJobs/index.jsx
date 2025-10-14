import React, { useState } from "react";
import JobDetailPage from "./features/MyJob";

const PostNewJob = () => {
  return (
    <>
      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        {/* Top Section with Full Width Content */}
        <div className="w-full">
          {/* Main Content - Full Width */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            {/* Dashboard Cards */}
            <div className="rounded-[1.5rem]">
              <JobDetailPage />
            </div>

            <div className="bg-white rounded-t-xl"></div>
          </div>
          <div className="rounded-[1.5rem] flex flex-col lg:flex-row w-full gap-4">
            <div className="flex-1"></div>
            <div className="flex-1"></div>
          </div>
        </div>
        <div className="rounded-[1.5rem]"></div>
      </div>
    </>
  );
};

export default PostNewJob;
