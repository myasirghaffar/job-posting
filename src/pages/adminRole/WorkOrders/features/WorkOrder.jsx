import React, { useState } from "react";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import ReuseableCard from "./ReuseableCard";

const WorkOrder = () => {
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
          title={`Work Orders`}
          showRoleFilter={false}
          showStatusFilter={true}
          showTypesFilter={false}
          showRatingFilter={false}
          showSeverityFilter={false}
          showExportButton={false}
          filters={filters}
          setFilters={setFilters}
        />
        <ReuseableCard
          Heading={"Kitchen Renovation Project"}
          number={"WO-001"}
          status={"Completed"}
        />
        <ReuseableCard
          Heading={"HVAC System Installation"}
          number={"WO-002"}
          status={"In Progress"}
        />
        <ReuseableCard
          Heading={"Bathroom Plumbing Repair"}
          number={"WO-003"}
          status={"Pending"}
        />
      </div>
    </div>
  );
};

export default WorkOrder;
