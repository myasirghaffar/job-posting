import React, { useState } from "react";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import Review from "./Review";
import FlagTag from "./FlagTag";

const RatingReview = () => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    dateRange: "",
    turmas: "",
    curso: "",
  });

  return (
    <div className="w-full">
      <div className="bg-white rounded-t-xl">
        <TableHeader
          title={`Rating and Reviews`}
          showRoleFilter={false}
          showStatusFilter={false}
          showTypesFilter={true}
          showRatingFilter={true}
          showSeverityFilter={false}
          showExportButton={false}
          filters={filters}
          setFilters={setFilters}
        />
        <Review
          heading={"Review ID-1"}
          reviewerName={"Maria Santtos"}
          review={"23 Reviews"}
          reviewHeading={"Master Bathroom Renovation"}
          headingText={
            "Outstanding work! Alex delivered exactly what we needed and more. The website is fast, responsive, and looks amazing."
          }
          flagStatus={"Flag"}
        />
        <Review
          heading={"Review ID-2"}
          reviewerName={"Maria Santtos"}
          review={"25 Reviews"}
          reviewHeading={"Master Bathroom Renovation"}
          headingText={
            "Outstanding work! Alex delivered exactly what we needed and more. The website is fast, responsive, and looks amazing."
          }
          flagStatus={"Flag"}
        />
        <FlagTag
          heading={"Review ID-1"}
          reviewerName={"Anonymous User → Problem Freelancer"}
          reviewHeading={"Master Bathroom Renovation"}
          headingText={
            "Outstanding work! Alex delivered exactly what we needed and more. The website is fast, responsive, and looks amazing."
          }
          flagStatus={"Approve"}
        />
      </div>
    </div>
  );
};

export default RatingReview;
