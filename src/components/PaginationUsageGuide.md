# ReusablePagination Component Usage Guide

## Overview
The `ReusablePagination` component provides a clean, modern pagination interface that matches the design snapshot. It includes previous/next navigation and numbered page buttons with proper active states.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `currentPage` | number | 1 | Current active page number |
| `totalPages` | number | 1 | Total number of pages |
| `onPageChange` | function | - | Callback function when page changes |
| `totalItems` | number | 0 | Total number of items (optional) |
| `itemsPerPage` | number | 10 | Items per page (optional) |
| `showPageInfo` | boolean | false | Show page information (optional) |

## Basic Usage

```jsx
import React, { useState } from 'react';
import ReusablePagination from './ReusablePagination';

const MyComponent = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Fetch data for the new page
    fetchDataForPage(page);
  };

  return (
    <ReusablePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={handlePageChange}
    />
  );
};
```

## With Data Table Integration

```jsx
import React, { useState, useMemo } from 'react';
import ReusablePagination from './ReusablePagination';
import ReusableDataTable from './ReusableDataTable';

const DataTableWithPagination = ({ data, columns }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Calculate pagination values
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Get current page data
  const currentPageData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, itemsPerPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      {/* Data Table */}
      <ReusableDataTable
        columns={columns}
        data={currentPageData}
        customCellRenderers={customCellRenderers}
        onRowClicked={handleRowClick}
      />

      {/* Pagination */}
      <div className="flex justify-center mt-4">
        <ReusablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
        />
      </div>
    </div>
  );
};
```

## With API Integration

```jsx
import React, { useState, useEffect } from 'react';
import ReusablePagination from './ReusablePagination';

const ApiDataComponent = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 20;

  const fetchData = async (page) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/data?page=${page}&limit=${itemsPerPage}`);
      const result = await response.json();
      
      setData(result.data);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          {/* Your data display component */}
          <DataDisplay data={data} />
          
          {/* Pagination */}
          <ReusablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalItems={data.length * totalPages}
            itemsPerPage={itemsPerPage}
          />
        </>
      )}
    </div>
  );
};
```

## Styling Features

- **Active Page**: Uses `bg-primary` for the current page button
- **Hover Effects**: Subtle hover states for better UX
- **Disabled States**: Proper disabled styling for first/last pages
- **Responsive**: Works well on all screen sizes
- **Clean Design**: Matches modern UI patterns

## Key Features

1. **Smart Page Display**: Shows ellipsis (...) for large page ranges
2. **Previous/Next Navigation**: Dedicated arrow buttons
3. **Active State**: Clear visual indication of current page
4. **Accessibility**: Proper disabled states and keyboard navigation
5. **Performance**: Only renders when needed (hides for single page)

## Integration with UserManagementComp

To integrate with your existing UserManagementComp:

```jsx
// In UserManagementComp.jsx
const [currentPage, setCurrentPage] = useState(1);
const [itemsPerPage] = useState(10);

// Add pagination logic to your existing data filtering
const paginatedData = useMemo(() => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return filteredData.slice(startIndex, endIndex);
}, [filteredData, currentPage, itemsPerPage]);

// Add pagination component after your ReusableDataTable
<ReusablePagination
  currentPage={currentPage}
  totalPages={Math.ceil(filteredData.length / itemsPerPage)}
  onPageChange={setCurrentPage}
  totalItems={filteredData.length}
  itemsPerPage={itemsPerPage}
/>
```
