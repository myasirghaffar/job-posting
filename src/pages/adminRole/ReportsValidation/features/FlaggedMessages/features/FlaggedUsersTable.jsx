import React, { useState } from "react";
import ReusableDataTable from "../../../../../../components/ReusableDataTable";
import TableHeader from "../../../../../../components/JobPostingResuable/TableHeader";
import {

  StudentIcon,
  DotsVerticalIcon,
  PaymentIcon,
  
  CheckIcon,
  CalendarIcon,
} from "../../../../../../assets/icons/icons";
import ReusablePagination from "../../../../../../components/ReusablePagination";

const FlaggedUsersTable = ({ onBidClick }) => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    dateRange: "",
    contractor: "",
    bankAccount: "",
  });

  // Filter options for dropdowns
  const statusOptions = ["Success", "Failed", "Pending"];
  const contractorOptions = ["David Kim", "Alex Rodriguez", "Maria Garia"];
  const bankAccountOptions = ["****5645", "Credit Card"];

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Original data - Bank Transfer data matching the snapshot
  const originalData = [
    {
      id: 1,
      transactionId: "PI_1234",
      contractor: "David Kim",
      amount: 12987,
      bankAccount: "****5645",
      status: "Success",
      date: "2023-07-02",
    },
    {
      id: 2,
      transactionId: "PI_1234",
      contractor: "Alex Rodriguez",
      amount: 12987,
      bankAccount: "****5645",
      status: "Failed",
      date: "2023-07-02",
    },
    {
      id: 3,
      transactionId: "PI_1234",
      contractor: "Maria Garia",
      amount: 12987,
      bankAccount: "****5645",
      status: "Success",
      date: "2023-07-02",
    },
    {
      id: 4,
      transactionId: "PI_1234",
      contractor: "Alex Rodriguez",
      amount: 12987,
      bankAccount: "****5645",
      status: "Pending",
      date: "2023-07-02",
    },
    {
      id: 5,
      transactionId: "PI_1234",
      contractor: "David Kim",
      amount: 12987,
      bankAccount: "****5645",
      status: "Success",
      date: "2023-07-02",
    },
    {
      id: 6,
      transactionId: "PI_1234",
      contractor: "Alex Rodriguez",
      amount: 12987,
      bankAccount: "****5645",
      status: "Failed",
      date: "2023-07-02",
    },
    {
      id: 7,
      transactionId: "PI_1234",
      contractor: "David Kim",
      amount: 12987,
      bankAccount: "Credit Card",
      status: "Success",
      date: "2023-07-02",
    },
    {
      id: 8,
      transactionId: "PI_1234",
      contractor: "Alex Rodriguez",
      amount: 12987,
      bankAccount: "****5645",
      status: "Success",
      date: "2023-07-02",
    },
    {
      id: 9,
      transactionId: "PI_1234",
      contractor: "David Kim",
      amount: 12987,
      bankAccount: "****5645",
      status: "Pending",
      date: "2023-07-02",
    },
  ];

  // Filter data based on current filters
  const filteredData = originalData.filter((item) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        item.transactionId.toLowerCase().includes(searchLower) ||
        item.contractor.toLowerCase().includes(searchLower) ||
        item.bankAccount.toLowerCase().includes(searchLower) ||
        item.amount.toString().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status) {
      if (item.status !== filters.status) return false;
    }

    // Contractor filter
    if (filters.contractor) {
      if (item.contractor !== filters.contractor) return false;
    }

    // Bank Account filter
    if (filters.bankAccount) {
      if (item.bankAccount !== filters.bankAccount) return false;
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
      key: "contractor",
      label: "Contractor",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#979797]" />
          <span>Contractor</span>
        </div>
      ),
    },
    {
      key: "amount",
      label: "Amount",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <span className="text-[#979797] font-bold">$</span>
          <span>Amount</span>
        </div>
      ),
    },
    {
      key: "bankAccount",
      label: "Bank Account",
      sortable: true,
      minWidth: "12rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <PaymentIcon className="w-4 h-4 text-[#979797]" />
          <span>Bank Account</span>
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
    contractor: (row) => (
      <div className="text-[#313D4F] font-medium">{row.contractor}</div>
    ),
    amount: (row) => (
      <div className="text-[#313D4F] font-medium">
        ${row.amount.toLocaleString()}
      </div>
    ),
    bankAccount: (row) => (
      <div className="text-[#8D9092] font-medium">{row.bankAccount}</div>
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
    date: (row) => (
      <div>
        <div className="text-[#8D9092] font-medium">{row.date}</div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          By: Admin User
        </div>
      </div>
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
          title={`Bank Transfer Review`}
          filters={filters}
          setFilters={setFilters}
          showRoleFilter={false}
          showStatusFilter={false}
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

export default FlaggedUsersTable;
