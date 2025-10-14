import React, { useState, useEffect } from "react";
import ReusableDataTable from "../../../../components/ReusableDataTable";
import ReusablePagination from "../../../../components/ReusablePagination";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import {
  StudentIcon,
  DotsVerticalIcon,
  ClientIcon,
  CalendarIcon,
  CheckIcon,
  TotalBidsIcon,
} from "../../../../assets/icons/icons";

const JobManagementComp = ({ onJobClick }) => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    types: "",
    rating: "",
    dateRange: "",
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Original data - this would typically come from an API
  const originalData = [
    {
      id: 1,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 2,
      name: "Alice Johnson",
      company: "Plumbing",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Suspended",
    },
    {
      id: 3,
      name: "Alice Johnson",
      company: "Electrical",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 4,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Pending",
    },
    {
      id: 5,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 6,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Suspended",
    },
    {
      id: 7,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 8,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 9,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 10,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 11,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 12,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
    {
      id: 13,
      name: "Alice Johnson",
      company: "Construction / Remodeling",
      client: "Alice Johnson",
      budgetRange: "$5,000 - $8,000",
      bidCount: "12 Bids",
      postedDate: "Posted: 2024-06-01",
      dueDate: "Due: 2024-07-15",
      status: "Active",
    },
  ];

  // Filter data based on current filters
  const filteredData = originalData.filter((item) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        item.name.toLowerCase().includes(searchLower) ||
        item.client.toLowerCase().includes(searchLower) ||
        item.budgetRange.toLowerCase().includes(searchLower) ||
        item.company.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status) {
      if (item.status !== filters.status) return false;
    }

    return true;
  });

  // Paginate the filtered data
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // Update positions after filtering and pagination
  const data = paginatedData.map((item, index) => ({
    ...item,
    position: startIndex + index + 1,
  }));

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
      key: "name",
      label: "Name",
      sortable: true,
      minWidth: "16rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-5 h-5 text-[#979797]" />
          <span>Name</span>
        </div>
      ),
    },
    {
      key: "client",
      label: "Client",
      sortable: true,
      minWidth: "10rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <ClientIcon className="w-4 h-4 text-[#979797]" />
          <span>Client</span>
        </div>
      ),
    },
    {
      key: "budget",
      label: "Budget & Bids",
      sortable: true,
      minWidth: "10rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <TotalBidsIcon className="w-3.5 h-3.5 text-[#979797]" />
          <span>Budget & Bids</span>
        </div>
      ),
    },
    {
      key: "timeline",
      label: "Timeline",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-[#979797]" />
          <span>Timeline</span>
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
    checkbox: () => (
      <input
        type="checkbox"
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        onClick={(e) => e.stopPropagation()}
      />
    ),
    name: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium">{row.name}</div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          {row.company}
        </div>
      </div>
    ),
    client: (row) => (
      <div className="text-[#8D9092] font-medium">{row.client}</div>
    ),
    budget: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium">{row.budgetRange}</div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          {row.bidCount}
        </div>
      </div>
    ),
    timeline: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium text-sm">
          {row.postedDate}
        </div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          {row.dueDate}
        </div>
      </div>
    ),
    status: (row) => {
      const getStatusStyles = (status) => {
        switch (status) {
          case "Active":
            return {
              container:
                "bg-[#05C16833] border border-[#05C16833] text-[#14CA74]",
              dot: "bg-[#14CA74]",
            };
          case "Suspended":
            return {
              container:
                "bg-[#FF5A6533] border border-[#FF5A6533] text-[#FF5A65]",
              dot: "bg-[#FF5A65]",
            };
          case "Pending":
            return {
              container:
                "bg-[#8D909233] border border-[#8D909233] text-[#8D9092]",
              dot: "bg-[#8D9092]",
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
          className={`inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-medium w-24 ${styles.container}`}
        >
          <div className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></div>
          {row.status}
        </span>
      );
    },
    actions: () => (
      <DotsVerticalIcon className="w-4 h-4 text-[#8D9092] cursor-pointer hover:text-[#313D4F]" />
    ),
  };

  const onRowClicked = (row) => {
    if (onJobClick) {
      onJobClick(row);
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-t-xl">
        <TableHeader
          title="Job Listing"
          filters={filters}
          setFilters={setFilters}
          showRoleFilter={false}
          showStatusFilter={true}
          showTypesFilter={false}
          showRatingFilter={false}
          showExportButton={false}
          showSeverityFilter={false}
        />

        <div>
          <ReusableDataTable
            columns={columns}
            data={data}
            customCellRenderers={customCellRenderers}
            onRowClicked={onRowClicked}
          />
        </div>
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

export default JobManagementComp;
