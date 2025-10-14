import React, { useState } from "react";
import ReusableDataTable from "../../../../components/ReusableDataTable";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import {
  RatingsIcon,
  JobsIcon,
  StudentIcon,
  DotsVerticalIcon,
  
  CheckIcon,
  CalendarIcon,
  ActiveJobs
} from "../../../../assets/icons/icons";
import ReusablePagination from "../../../../components/ReusablePagination";

const PaymentTransfer = ({ onBidClick }) => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    dateRange: "",
    turmas: "",
    curso: "",
  });

  // Status options for dropdown
  const statusOptions = ["Success", "Failed", "Pending"];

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
      transactionId: "PI_1234",
      amount: 18500,
      project: "Kitchen Renovation",
      fromParty: "John Smith",
      toParty: "Alex Rodriguez",
      paymentMethod: "Credit Card",
      status: "Success",
      date: "2024-06-01",
    },
    {
      id: 2,
      transactionId: "PI_1235",
      amount: 8200,
      project: "Bathroom Plumbing",
      fromParty: "Sarah Johnson",
      toParty: "Maria Garcia",
      paymentMethod: "Credit Card",
      status: "Failed",
      date: "2024-06-01",
    },
    {
      id: 3,
      transactionId: "PI_1236",
      amount: 15200,
      project: "Living Room Flooring",
      fromParty: "Mike Davis",
      toParty: "David Chen",
      paymentMethod: "Credit Card",
      status: "Success",
      date: "2024-06-01",
    },
    {
      id: 4,
      transactionId: "PI_1237",
      amount: 6800,
      project: "Electrical Wiring",
      fromParty: "Lisa Brown",
      toParty: "Sarah Johnson",
      paymentMethod: "Credit Card",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 5,
      transactionId: "PI_1238",
      amount: 11200,
      project: "Roof Repair",
      fromParty: "John Taylor",
      toParty: "Tom Anderson",
      paymentMethod: "Credit Card",
      status: "Success",
      date: "2024-06-01",
    },
    {
      id: 6,
      transactionId: "PI_1239",
      amount: 4200,
      project: "Garden Landscaping",
      fromParty: "Jennifer Lee",
      toParty: "Emma Wilson",
      paymentMethod: "Credit Card",
      status: "Failed",
      date: "2024-06-01",
    },
    {
      id: 7,
      transactionId: "PI_1240",
      amount: 25600,
      project: "HVAC Installation",
      fromParty: "Chris Thompson",
      toParty: "Robert Martinez",
      paymentMethod: "Credit Card",
      status: "Success",
      date: "2024-06-01",
    },
    {
      id: 8,
      transactionId: "PI_1241",
      amount: 13800,
      project: "Bathroom Renovation",
      fromParty: "Rachel Green",
      toParty: "Amanda White",
      paymentMethod: "Credit Card",
      status: "Success",
      date: "2024-06-01",
    },
    {
      id: 9,
      transactionId: "PI_1242",
      amount: 19200,
      project: "Deck Construction",
      fromParty: "Mark Johnson",
      toParty: "Kevin Moore",
      paymentMethod: "Credit Card",
      status: "Pending",
      date: "2024-06-01",
    },
    {
      id: 10,
      transactionId: "PI_1243",
      amount: 9800,
      project: "Window Replacement",
      fromParty: "Susan Clark",
      toParty: "Nicole Adams",
      paymentMethod: "Credit Card",
      status: "Success",
      date: "2024-06-01",
    },
    {
      id: 11,
      transactionId: "PI_1244",
      amount: 32400,
      project: "Basement Finishing",
      fromParty: "Paul Miller",
      toParty: "Daniel Kim",
      paymentMethod: "Credit Card",
      status: "Failed",
      date: "2024-06-01",
    },
    {
      id: 12,
      transactionId: "PI_1245",
      amount: 45600,
      project: "Pool Installation",
      fromParty: "Alice Johnson",
      toParty: "Michelle Rodriguez",
      paymentMethod: "Credit Card",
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
        item.transactionId.toLowerCase().includes(searchLower) ||
        item.project.toLowerCase().includes(searchLower) ||
        item.fromParty.toLowerCase().includes(searchLower) ||
        item.toParty.toLowerCase().includes(searchLower);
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
      key: "transactionId",
      label: "Transaction ID",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#979797]" />
          <span>Transaction ID</span>
        </div>
      ),
    },
    {
      key: "amountProject",
      label: "Amount & Project",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <span className="text-[#979797] font-bold">$</span>
          <span>Amount & Project</span>
        </div>
      ),
    },
    {
      key: "parties",
      label: "Parties",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#979797]" />
          <span>Parties</span>
        </div>
      ),
    },
    {
      key: "paymentMethod",
      label: "Payment Method",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <ActiveJobs className="w-4 h-4 text-[#979797]" />
          <span>Payment Method</span>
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
    transactionId: (row) => (
      <div className="text-[#313D4F] font-medium">{row.transactionId}</div>
    ),
    amountProject: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium">
          ${row.amount.toLocaleString()}
        </div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          {row.project}
        </div>
      </div>
    ),
    parties: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium text-sm">
          From: {row.fromParty}
        </div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          To: {row.toParty}
        </div>
      </div>
    ),
    paymentMethod: (row) => (
      <div className="text-[#8D9092] font-medium">{row.paymentMethod}</div>
    ),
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
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-medium ${styles.container}`}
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
          title={`Payment Transfer`}
          filters={filters}
          setFilters={setFilters}
          showRoleFilter={false}
          showStatusFilter={true}
          showTypesFilter={false}
          showRatingFilter={false}
          showExportButton={true}
          showSeverityFilter={false}
          statusOptions={statusOptions}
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

export default PaymentTransfer;
