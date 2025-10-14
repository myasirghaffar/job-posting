import React, { useState, useMemo } from 'react';
import ReusablePagination from './ReusablePagination';
import ReusableDataTable from './ReusableDataTable';

// Sample data for demonstration
const sampleData = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'Manager', status: 'Inactive' },
  { id: 4, name: 'David Wilson', email: 'david@example.com', role: 'User', status: 'Active' },
  { id: 5, name: 'Eva Brown', email: 'eva@example.com', role: 'Admin', status: 'Active' },
  { id: 6, name: 'Frank Miller', email: 'frank@example.com', role: 'User', status: 'Inactive' },
  { id: 7, name: 'Grace Lee', email: 'grace@example.com', role: 'Manager', status: 'Active' },
  { id: 8, name: 'Henry Taylor', email: 'henry@example.com', role: 'User', status: 'Active' },
  { id: 9, name: 'Ivy Chen', email: 'ivy@example.com', role: 'Admin', status: 'Inactive' },
  { id: 10, name: 'Jack Wilson', email: 'jack@example.com', role: 'User', status: 'Active' },
  { id: 11, name: 'Kate Johnson', email: 'kate@example.com', role: 'Manager', status: 'Active' },
  { id: 12, name: 'Liam Brown', email: 'liam@example.com', role: 'User', status: 'Inactive' },
  { id: 13, name: 'Mia Davis', email: 'mia@example.com', role: 'Admin', status: 'Active' },
  { id: 14, name: 'Noah Smith', email: 'noah@example.com', role: 'User', status: 'Active' },
  { id: 15, name: 'Olivia Wilson', email: 'olivia@example.com', role: 'Manager', status: 'Inactive' },
];

const PaginationExample = () => {
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); // Show 5 items per page

  // Calculate pagination values
  const totalItems = sampleData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Get current page data
  const currentPageData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sampleData.slice(startIndex, endIndex);
  }, [currentPage, itemsPerPage]);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Table columns configuration
  const columns = [
    {
      key: 'id',
      label: 'ID',
      sortable: true,
    },
    {
      key: 'name',
      label: 'Name',
      sortable: true,
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
    },
  ];

  // Custom cell renderers
  const customCellRenderers = {
    status: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        row.status === 'Active' 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {row.status}
      </span>
    ),
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Pagination Example</h1>
        
        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <ReusableDataTable
            columns={columns}
            data={currentPageData}
            customCellRenderers={customCellRenderers}
            onRowClicked={(row) => console.log('Row clicked:', row)}
          />
        </div>

        {/* Pagination */}
        <div className="flex justify-center">
          <ReusablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            showPageInfo={false}
          />
        </div>

        {/* Page Info (Optional) */}
        <div className="text-center mt-4 text-sm text-gray-600">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
        </div>
      </div>
    </div>
  );
};

export default PaginationExample;
