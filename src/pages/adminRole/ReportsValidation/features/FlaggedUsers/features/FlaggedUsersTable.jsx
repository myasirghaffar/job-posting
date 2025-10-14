import React, { useState } from "react";
import ReusableDataTable from "../../../../../../components/ReusableDataTable";
import TableHeader from "../../../../../../components/JobPostingResuable/TableHeader";
import {

  StudentIcon,
  DotsVerticalIcon,
  PaymentIcon,
  DocumentIcon2,
  
  CheckIcon,
  CalendarIcon,
} from "../../../../../../assets/icons/icons";
import ReusablePagination from "../../../../../../components/ReusablePagination";

const FlaggedUsersTable = ({ onBidClick }) => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    severity: "",
    reporter: "",
    dateRange: "",
  });

  // Filter options for dropdowns
  const statusOptions = ["Pending", "Resolved", "Success"];
  const severityOptions = ["High", "Medium", "Low"];
  const reporterOptions = ["System Auto-detection", "User- Sarah Johnson"];

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Original data - Flagged Users data matching the snapshot
  const originalData = [
    {
      id: 1,
      userName: "Alice Johnson",
      userEmail: "alice.johnson@company.com",
      reportDetail: "Multiple Spam reports",
      reportCount: "8 total reports",
      reporter: "System Auto-detection",
      severity: "Low",
      status: "Resolved",
      date: "2024-06-01",
    },
    {
      id: 2,
      userName: "Alice Johnson",
      userEmail: "alice.johnson@company.com",
      reportDetail: "Multiple Spam reports",
      reportCount: "8 total reports",
      reporter: "User- Sarah Johnson",
      severity: "High",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 3,
      userName: "Alice Johnson",
      userEmail: "alice.johnson@company.com",
      reportDetail: "Multiple Spam reports",
      reportCount: "8 total reports",
      reporter: "User- Sarah Johnson",
      severity: "Low",
      status: "Success",
      date: "2024-06-01",
    },
    {
      id: 4,
      userName: "Alice Johnson",
      userEmail: "alice.johnson@company.com",
      reportDetail: "Multiple Spam reports",
      reportCount: "8 total reports",
      reporter: "User- Sarah Johnson",
      severity: "Medium",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 5,
      userName: "Alice Johnson",
      userEmail: "alice.johnson@company.com",
      reportDetail: "Multiple Spam reports",
      reportCount: "8 total reports",
      reporter: "User- Sarah Johnson",
      severity: "Low",
      status: "Resolved",
      date: "2024-06-01",
    },
    {
      id: 6,
      userName: "Alice Johnson",
      userEmail: "alice.johnson@company.com",
      reportDetail: "Multiple Spam reports",
      reportCount: "8 total reports",
      reporter: "User- Sarah Johnson",
      severity: "High",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 7,
      userName: "Alice Johnson",
      userEmail: "alice.johnson@company.com",
      reportDetail: "Multiple Spam reports",
      reportCount: "8 total reports",
      reporter: "User- Sarah Johnson",
      severity: "Low",
      status: "Resolved",
      date: "2024-06-01",
    },
  ];

  // Filter data based on current filters
  const filteredData = originalData.filter((item) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        item.userName.toLowerCase().includes(searchLower) ||
        item.userEmail.toLowerCase().includes(searchLower) ||
        item.reportDetail.toLowerCase().includes(searchLower) ||
        item.reporter.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status) {
      if (item.status !== filters.status) return false;
    }

    // Severity filter
    if (filters.severity) {
      if (item.severity !== filters.severity) return false;
    }

    // Reporter filter
    if (filters.reporter) {
      if (item.reporter !== filters.reporter) return false;
    }

    // Date Range filter
    if (filters.dateRange) {
      // Add date range filtering logic here if needed
      // For now, keeping it simple
    }

    return true;
  });

  // Paginate the filtered data
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const data = filteredData.slice(startIndex, endIndex);

  const columns = [
    {
      key: "checkbox",
      label: "",
      sortable: false,
      minWidth: "2rem",
      maxWidth: "4rem",
      headerRenderer: () => <div></div>,
    },
    {
      key: "user",
      label: "User",
      sortable: true,
      minWidth: "16rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#8D9092]" />
          <span>User</span>
        </div>
      ),
    },
    {
      key: "reportDetail",
      label: "Report Detail",
      sortable: true,
      minWidth: "14rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <DocumentIcon2 className="w-4 h-4 text-[#979797]" />
          <span>Report Detail</span>
        </div>
      ),
    },
    {
      key: "reporter",
      label: "Reporter",
      sortable: true,
      minWidth: "14rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#979797]" />
          <span>Reporter</span>
        </div>
      ),
    },
    {
      key: "severity",
      label: "Severity",
      sortable: true,
      minWidth: "10rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <CheckIcon className="w-4 h-4 text-[#979797]" />
          <span>Severity</span>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      minWidth: "10rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <CheckIcon className="w-4 h-4 text-[#979797]" />
          <span>Status</span>
        </div>
      ),
    },
    {
      key: "date",
      label: "Date",
      sortable: true,
      minWidth: "10rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-[#979797]" />
          <span>Date</span>
        </div>
      ),
    },
    {
      key: "actions",
      sortable: false,
      minWidth: "2rem",
      maxWidth: "4rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <span></span>
        </div>
      ),
    },
  ];

  const customCellRenderers = {
    checkbox: (row) => (
      <input
        type="checkbox"
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
    ),
    user: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
        <div>
          <div className="text-[#313D4F] font-semibold">{row.userName}</div>
          <div className="text-[#8D9092] text-sm">{row.userEmail}</div>
        </div>
      </div>
    ),
    reportDetail: (row) => (
      <div>
        <div className="text-[#313D4F] font-semibold">{row.reportDetail}</div>
        <div className="text-[#8D9092] text-sm">{row.reportCount}</div>
      </div>
    ),
    reporter: (row) => (
      <div className="text-[#313D4F] font-medium">{row.reporter}</div>
    ),
    severity: (row) => {
      const getSeverityStyles = (severity) => {
        switch (severity) {
          case "Low":
            return {
              container:
                "bg-[#05C16833] border border-[#05C16833] text-[#14CA74]",
              dot: "bg-[#14CA74]",
            };
          case "High":
            return {
              container:
                "bg-[#FF5A6533] border border-[#FF5A6533] text-[#FF5A65]",
              dot: "bg-[#FF5A65]",
            };
          case "Medium":
            return {
              container:
                "bg-[#F59E0B33] border border-[#F59E0B33] text-[#F59E0B]",
              dot: "bg-[#F59E0B]",
            };
          default:
            return {
              container:
                "bg-[#8D909233] border border-[#8D909233] text-[#8D9092]",
              dot: "bg-[#8D9092]",
            };
        }
      };

      const styles = getSeverityStyles(row.severity);

      return (
        <span
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-medium w-[5rem] justify-center ${styles.container}`}
        >
          <div className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></div>
          {row.severity}
        </span>
      );
    },
    status: (row) => {
      const getStatusStyles = (status) => {
        switch (status) {
          case "Success":
            return {
              container:
                "bg-[#05C16833] border border-[#05C16833] text-[#14CA74]",
              dot: "bg-[#14CA74]",
            };
          case "Failed":
            return {
              container:
                "bg-[#FF5A6533] border border-[#FF5A6533] text-[#FF5A65]",
              dot: "bg-[#FF5A65]",
            };
          case "Pending":
            return {
              container:
                "bg-[#F59E0B33] border border-[#F59E0B33] text-[#F59E0B]",
              dot: "bg-[#F59E0B]",
            };
          default:
            return {
              container:
                "bg-[#8D909233] border border-[#8D909233] text-[#8D9092]",
              dot: "bg-[#8D9092]",
            };
        }
      };

      const styles = getStatusStyles(row.status);

      return (
        <span
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-medium w-[5rem] justify-center ${styles.container}`}
        >
          <div className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></div>
          {row.status}
        </span>
      );
    },
    date: (row) => (
      <div className="text-[#8D9092] font-medium">{row.date}</div>
    ),
    actions: (row) => (
      <DotsVerticalIcon className="w-4 h-4 text-[#8D9092] cursor-pointer hover:text-[#313D4F]" />
    ),
  };


  const onRowClicked = (row) => {
    console.log("Row clicked:", row);
    if (onBidClick) {
      onBidClick(row);
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-t-xl">
        <TableHeader
          title={`Flagged Users`}
          filters={filters}
          setFilters={setFilters}
          showRoleFilter={false}
          showTypesFilter={false}
          showRatingFilter={false}
          showExportButton={false}
          showSeverityFilter={true}
          showStatusFilter={true}
          statusOptions={statusOptions}
          severityOptions={severityOptions}
          tableData={data}
          columns={columns}
        />

        <ReusableDataTable
          columns={columns}
          data={data}
          customCellRenderers={customCellRenderers}
          onRowClicked={onRowClicked}
        />
      </div>
      {/* Pagination */}
      <div className="mt-6">
        <ReusablePagination
          currentPage={currentPage}
          totalPages={Math.ceil(filteredData.length / itemsPerPage)}
          onPageChange={setCurrentPage}
          totalItems={filteredData.length}
          itemsPerPage={itemsPerPage}
          alignment="right"
        />
      </div>
    </div>
  );
};

export default FlaggedUsersTable;
