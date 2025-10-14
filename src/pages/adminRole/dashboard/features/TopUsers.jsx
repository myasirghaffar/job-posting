import React, { useState } from "react";
import ReusableDataTable from "../../../../components/ReusableDataTable";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import {
  RatingsIcon,
  JobsIcon,
  StudentIcon,
  DotsVerticalIcon,
} from "../../../../assets/icons/icons";
import ReusablePagination from "../../../../components/ReusablePagination";

const TopUsers = () => {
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
      position: 1,
      name: "Alice Johnson",
      email: "alice.johnson@company.com",
      jobsCount: 12,
      spending: 4567,
      role: "Client",
      rating: 4.8,
      turmas: "12 - A",
      curso: "Mecanica",
    },
    {
      id: 2,
      position: 2,
      name: "Bob Smith",
      email: "bob.smith@company.com",
      jobsCount: 8,
      spending: 3200,
      role: "Freelancer",
      rating: 4.6,
      turmas: "12 - B",
      curso: "Informatica",
    },
    {
      id: 3,
      position: 3,
      name: "Carol Davis",
      email: "carol.davis@company.com",
      jobsCount: 15,
      spending: 5200,
      role: "Client",
      rating: 4.9,
      turmas: "11 - A",
      curso: "Eletronica",
    },
    {
      id: 4,
      position: 4,
      name: "David Wilson",
      email: "david.wilson@company.com",
      jobsCount: 6,
      spending: 2800,
      role: "Freelancer",
      rating: 4.7,
      turmas: "11 - B",
      curso: "Construcao",
    },
    {
      id: 5,
      position: 5,
      name: "Eva Brown",
      email: "eva.brown@company.com",
      jobsCount: 10,
      spending: 3900,
      role: "Client",
      rating: 4.5,
      turmas: "10 - A",
      curso: "Mecanica",
    },
    {
      id: 6,
      position: 6,
      name: "Frank Miller",
      email: "frank.miller@company.com",
      jobsCount: 14,
      spending: 4800,
      role: "Admin",
      rating: 4.9,
      turmas: "10 - B",
      curso: "Informatica",
    },
    {
      id: 7,
      position: 7,
      name: "Grace Lee",
      email: "grace.lee@company.com",
      jobsCount: 9,
      spending: 3500,
      role: "Manager",
      rating: 4.8,
      turmas: "12 - A",
      curso: "Eletronica",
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
        item.curso.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Role filter
    if (filters.role) {
      if (item.role !== filters.role) return false;
    }

    // Turmas filter
    if (filters.turmas) {
      if (item.turmas !== filters.turmas) return false;
    }

    // Curso filter
    if (filters.curso) {
      if (item.curso !== filters.curso) return false;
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
      minWidth: "10rem",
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
      minWidth: "10rem",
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
      key: "actions",
      //   label: "Actions",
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
          title={`Top Users`}
          filters={filters}
          setFilters={setFilters}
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

export default TopUsers;
