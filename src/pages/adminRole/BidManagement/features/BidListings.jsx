import React, { useState } from "react";
import ReusableDataTable from "../../../../components/ReusableDataTable";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import {
  RatingsIcon,
  JobsIcon,
  DotsVerticalIcon,
  BidsIcon,
  ClientIcon,
  CheckIcon,
  CalendarIcon,
} from "../../../../assets/icons/icons";
import ReusablePagination from "../../../../components/ReusablePagination";

const BidListings = ({ onBidClick }) => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    dateRange: "",
    turmas: "",
    curso: "",
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Original data - this would typically come from an API
  const originalData = [
    {
      id: 1,
      jobTitle: "Kitchen Renovation Project",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Accepted",
      date: "2024-06-01",
    },
    {
      id: 2,
      jobTitle: "Bathroom Plumbing Repair",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Rejected",
      date: "2024-06-01",
    },
    {
      id: 3,
      jobTitle: "Kitchen Renovation Project",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 4,
      jobTitle: "Bathroom Plumbing Repair",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Accepted",
      date: "2024-06-01",
    },
    {
      id: 5,
      jobTitle: "Kitchen Renovation Project",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Rejected",
      date: "2024-06-01",
    },
    {
      id: 6,
      jobTitle: "Bathroom Plumbing Repair",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 7,
      jobTitle: "Kitchen Renovation Project",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Accepted",
      date: "2024-06-01",
    },
    {
      id: 8,
      jobTitle: "Bathroom Plumbing Repair",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Rejected",
      date: "2024-06-01",
    },
    {
      id: 9,
      jobTitle: "Kitchen Renovation Project",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 10,
      jobTitle: "Bathroom Plumbing Repair",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Accepted",
      date: "2024-06-01",
    },
    {
      id: 11,
      jobTitle: "Kitchen Renovation Project",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Rejected",
      date: "2024-06-01",
    },
    {
      id: 12,
      jobTitle: "Bathroom Plumbing Repair",
      bidderName: "Alex Rodriguez",
      rating: 4.5,
      budget: 5000,
      timeEstimate: "6 weeks",
      client: "Alice Johnson",
      status: "Pending",
      date: "2024-06-01",
    },
  ];

  // Filter data based on current filters
  const filteredData = originalData.filter((item) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        item.jobTitle.toLowerCase().includes(searchLower) ||
        item.bidderName.toLowerCase().includes(searchLower) ||
        item.client.toLowerCase().includes(searchLower);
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
      key: "jobBidder",
      label: "Job & Bidder",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <JobsIcon className="w-4 h-4 text-[#979797]" />
          <span>Job & Bidder</span>
        </div>
      ),
    },
    {
      key: "budgetBids",
      label: "Budget & Bids",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <BidsIcon className="w-5 h-5 text-[#979797]" />
          <span>Budget & Bids</span>
        </div>
      ),
    },
    {
      key: "client",
      label: "Client",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <ClientIcon className="w-3.5 h-3.5 text-[#979797]" />
          <span>Client</span>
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
          <CheckIcon className="w-3 h-3 text-[#979797]" />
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
          <CalendarIcon className="w-3 h-3 text-[#979797]" />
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
    jobBidder: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium">{row.jobTitle}</div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-[#979797] text-[0.625rem] font-normal">
            {row.bidderName}
          </span>
          <RatingsIcon className="w-3 h-3 text-yellow-400 fill-current" />
          <span className="text-[#979797] text-[0.625rem] font-normal">
            {row.rating}
          </span>
        </div>
      </div>
    ),
    budgetBids: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium">
          ${row.budget.toLocaleString()}
        </div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          Time: {row.timeEstimate}
        </div>
      </div>
    ),
    client: (row) => (
      <div className="text-[#8D9092] font-medium">{row.client}</div>
    ),
    status: (row) => {
      const getStatusStyles = (status) => {
        switch (status) {
          case "Accepted":
            return {
              container:
                "bg-[#05C16833] border border-[#05C16833] text-[#14CA74]",
              dot: "bg-[#14CA74]",
            };
          case "Rejected":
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
    date: (row) => <div className="text-[#8D9092] font-medium">{row.date}</div>,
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
          title={`Bid Listings`}
          filters={filters}
          setFilters={setFilters}
          showRoleFilter={false}
          showStatusFilter={true}
          showTypesFilter={false}
          showRatingFilter={false}
          showExportButton={false}
          showSeverityFilter={false}
          statusOptions={[
            { value: "Accepted", label: "Accepted" },
            { value: "Rejected", label: "Rejected" },
            { value: "Pending", label: "Pending" },
          ]}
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

export default BidListings;
