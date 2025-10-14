import React, { useState, useEffect } from "react";
import ReusableDataTable from "../../../../components/ReusableDataTable";
import ReusablePagination from "../../../../components/ReusablePagination";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import { useSelector } from "react-redux";
import {
  RatingsIcon,
  JobsIcon,
  StudentIcon,
  DotsVerticalIcon,
} from "../../../../assets/icons/icons";

const UserManagementComp = () => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    types: "",
    rating: "",
    dateRange: "",
    turmas: "",
    curso: "",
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
      position: 1,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      role: "Client",
      jobsCount: 12,
      spending: 4567,
      rating: 4.8,
      status: "Active",
      types: "Client Reviews",
    },
    {
      id: 2,
      position: 2,
      name: "Bob Smith",
      email: "bob.smith@company.com",
      role: "Freelancer",
      jobsCount: 8,
      spending: 3200,
      rating: 4.6,
      status: "Suspended",
      types: "Freelancer Reviews",
    },
    {
      id: 3,
      position: 3,
      name: "Carol Davis",
      email: "carol.davis@company.com",
      role: "Client",
      jobsCount: 15,
      spending: 5200,
      rating: 4.9,
      status: "Active",
      types: "Client Reviews",
    },
    {
      id: 4,
      position: 4,
      name: "David Wilson",
      email: "david.wilson@company.com",
      role: "Freelancer",
      jobsCount: 6,
      spending: 2800,
      rating: 4.7,
      status: "Pending",
      types: "Freelancer Reviews",
    },
    {
      id: 5,
      position: 5,
      name: "Eva Brown",
      email: "eva.brown@company.com",
      role: "Client",
      jobsCount: 10,
      spending: 3900,
      rating: 4.5,
      status: "Active",
    },
    {
      id: 6,
      position: 6,
      name: "Frank Miller",
      email: "frank.miller@company.com",
      role: "Admin",
      jobsCount: 14,
      spending: 4800,
      rating: 4.9,
      status: "Active",
    },
    {
      id: 7,
      position: 7,
      name: "Grace Lee",
      email: "grace.lee@company.com",
      role: "Manager",
      jobsCount: 9,
      spending: 3500,
      rating: 4.8,
      status: "Suspended",
    },
    {
      id: 8,
      position: 8,
      name: "Henry Taylor",
      email: "henry.taylor@company.com",
      role: "User",
      jobsCount: 12,
      spending: 4567,
      rating: 4.8,
      status: "Active",
    },
    {
      id: 9,
      position: 9,
      name: "Ivy Chen",
      email: "ivy.chen@company.com",
      role: "Admin",
      jobsCount: 15,
      spending: 5200,
      rating: 4.9,
      status: "Active",
    },
    {
      id: 10,
      position: 10,
      name: "Jack Wilson",
      email: "jack.wilson@company.com",
      role: "User",
      jobsCount: 8,
      spending: 3200,
      rating: 4.6,
      status: "Suspended",
    },
    {
      id: 11,
      position: 11,
      name: "Kate Johnson",
      email: "kate.johnson@company.com",
      role: "Manager",
      jobsCount: 10,
      spending: 3900,
      rating: 4.5,
      status: "Active",
    },
    {
      id: 12,
      position: 12,
      name: "Liam Brown",
      email: "liam.brown@company.com",
      role: "User",
      jobsCount: 6,
      spending: 2800,
      rating: 4.7,
      status: "Pending",
    },
    {
      id: 13,
      position: 13,
      name: "Mia Davis",
      email: "mia.davis@company.com",
      role: "Admin",
      jobsCount: 14,
      spending: 4800,
      rating: 4.9,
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
        item.email.toLowerCase().includes(searchLower) ||
        item.role.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Role filter
    if (filters.role) {
      if (item.role !== filters.role) return false;
    }

    // Status filter
    if (filters.status) {
      if (item.status !== filters.status) return false;
    }

    // Types filter
    if (filters.types) {
      if (item.types !== filters.types) return false;
    }

    // Rating filter
    if (filters.rating) {
      const ratingValue = parseFloat(filters.rating);
      const itemRating = parseFloat(item.rating);
      if (itemRating < ratingValue) return false;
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
      key: "position",
      label: "Position",
      sortable: true,
      minWidth: "6rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#979797]" />
          <span>Position</span>
        </div>
      ),
    },
    {
      key: "name",
      label: "Name",
      sortable: true,
      minWidth: "16rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#979797]" />
          <span>Name</span>
        </div>
      ),
    },
    {
      key: "jobsSpending",
      label: "Jobs/Spending",
      sortable: true,
      minWidth: "10rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <JobsIcon className="w-4 h-4 text-[#979797]" />
          <span>Jobs/Spending</span>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      sortable: true,
      minWidth: "8rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <StudentIcon className="w-4 h-4 text-[#979797]" />
          <span>Role</span>
        </div>
      ),
    },
    {
      key: "rating",
      label: "Rating",
      sortable: true,
      minWidth: "10rem",
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          <RatingsIcon className="w-4 h-4 text-[#979797]" />
          <span>Rating</span>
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
          <StudentIcon className="w-4 h-4 text-[#979797]" />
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
    checkbox: (row) => (
      <input
        type="checkbox"
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
    ),
    position: (row) => (
      <span className="text-[#8D9092] font-medium">
        #{String(row.position).padStart(2, "0")}
      </span>
    ),
    name: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium ">{row.name}</div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          {row.email}
        </div>
      </div>
    ),
    jobsSpending: (row) => (
      <div>
        <div className="text-[#313D4F] font-medium">{row.jobsCount} jobs</div>
        <div className="text-[#979797] text-[0.625rem] font-normal mt-1">
          ${row.spending.toLocaleString()}
        </div>
      </div>
    ),
    role: (row) => (
      <div className="text-[#8D9092] font-medium text-center">{row.role}</div>
    ),
    rating: (row) => (
      <div className="flex items-center gap-1">
        <span className="text-[#8D9092] font-medium">{row.rating}</span>
        <RatingsIcon className="w-4 h-4 text-yellow-400 fill-current" />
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
    actions: (row) => (
      <DotsVerticalIcon className="w-4 h-4 text-[#8D9092] cursor-pointer hover:text-[#313D4F]" />
    ),
  };

  const onRowClicked = (row) => {
    console.log("Row clicked:", row);
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-t-xl">
        <TableHeader
          title="User List"
          filters={filters}
          setFilters={setFilters}
          showRoleFilter={true}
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

export default UserManagementComp;
