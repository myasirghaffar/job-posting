import React from "react";
import DataTable from "react-data-table-component";

const ReusableDataTable = ({
  loading = false,
  columns = [],
  data = [],
  customCellRenderers = {},
  customStyles = {},
  onRowClicked,
}) => {
  // Format columns for react-data-table-component
  const formatColumns = columns.map((column) => {
    const col = { ...column };

    // Set selector for data access
    col.selector = (row) => row[column.key];

    // Use custom header renderer if provided, otherwise use label
    col.name = column.headerRenderer ? column.headerRenderer() : column.label;

    // Apply custom column styles if provided
    if (column.style) {
      col.style = column.style;
    }

    // Handle minWidth for columns - react-data-table-component expects this in style
    if (column.minWidth) {
      col.style = {
        ...col.style,
        minWidth: column.minWidth,
      };
    }

    // Handle width for columns
    if (column.width) {
      col.style = {
        ...col.style,
        width: column.width,
      };
    }

    // Use custom cell renderer if provided, otherwise use default
    if (customCellRenderers[column.key]) {
      col.cell = (row) => customCellRenderers[column.key](row, column);
    } else if (column.render) {
      // Use render function from column definition
      col.cell = (row) => column.render(row);
    } else {
      col.cell = (row) => (
        <span className="text-gray-700 font-medium">{row[column.key]}</span>
      );
    }

    return col;
  });

  // Default styles for DataTable (matching snapshot)
  const defaultStyles = {
    table: {
      style: {
        borderSpacing: "0",
        width: "100%",
        minWidth: "100%",
        borderCollapse: "separate",
        backgroundColor: "#ffffff",
        tableLayout: "auto",
      },
    },
    tableWrapper: {
      style: {
        borderRadius: "12px",
        overflowX: "auto",
        overflowY: "hidden",
        backgroundColor: "#ffffff",
        boxShadow:
          "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        border: "none",
      },
    },
    headRow: {
      style: {
        backgroundColor: "#f8fafc",
        minHeight: "56px",
        borderBottom: "none",
        fontFamily: '"Poppins", sans-serif',
      },
    },
    headCells: {
      style: {
        padding: "16px 20px",
        fontWeight: "600",
        color: "#2A2A2A",
        fontSize: "12px",
        fontFamily: '"Poppins", sans-serif',
        borderBottom: "none",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        textAlign: "left",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        "&:last-child": {
          borderRight: "none",
        },
      },
    },
    rows: {
      style: {
        fontSize: "12px",
        fontWeight: "500",
        minHeight: "72px",
        backgroundColor: "#ffffff",
        color: "#2A2A2A",
        transition: "all 0.2s ease",
        borderBottom: "none",
        "&:hover": {
          backgroundColor: "#f9fafb",
        },
        "&:nth-child(even)": {
          backgroundColor: "#DFE5EE30",
        },
        "&:last-child": {
          borderBottom: "none",
        },
      },
    },
    cells: {
      style: {
        padding: "16px 20px",
        fontSize: "12px",
        fontWeight: "500",
        fontFamily: '"Poppins", sans-serif',
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        textAlign: "left",
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
        borderBottom: "none",
        border: "none",
        "&:last-child": {
          borderRight: "none",
        },
      },
    },
  };

  // Merge custom styles with default styles
  const mergedStyles = {
    ...defaultStyles,
    ...customStyles,
    headRow: {
      ...defaultStyles.headRow,
      ...customStyles.headRow,
    },
    headCells: {
      ...defaultStyles.headCells,
      ...customStyles.headCells,
    },
    rows: {
      ...defaultStyles.rows,
      ...customStyles.rows,
    },
    cells: {
      ...defaultStyles.cells,
      ...customStyles.cells,
    },
    // Override react-data-table-component default borders
    noData: {
      style: {
        border: "none",
      },
    },
    pagination: {
      style: {
        border: "none",
      },
    },
  };

  return (
    <div
      className="bg-white custom-data-table"
      style={{ overflowX: "auto", width: "100%" }}
    >
      <style>{`
        .custom-data-table .rdt_TableRow {
          border-bottom: none !important;
          border: none !important;
        }
        .custom-data-table .rdt_TableCell {
          border: none !important;
          border-bottom: none !important;
          border-right: none !important;
          border-left: none !important;
          border-top: none !important;
        }
        .custom-data-table .rdt_TableHeadRow {
          border-bottom: none !important;
          border: none !important;
        }
        .custom-data-table .rdt_TableHeadRow .rdt_TableCol {
          border: none !important;
          border-bottom: none !important;
          border-right: none !important;
          border-left: none !important;
          border-top: none !important;
        }
        .custom-data-table .rdt_Table {
          border-collapse: separate !important;
          border-spacing: 0 !important;
          border: none !important;
        }
        .custom-data-table .rdt_Table td,
        .custom-data-table .rdt_Table th {
          border: none !important;
          border-bottom: none !important;
          border-right: none !important;
          border-left: none !important;
          border-top: none !important;
        }
        .custom-data-table .rdt_TableRow:hover {
          border-bottom: none !important;
          border: none !important;
        }
        .custom-data-table .rdt_TableHeadRow:hover {
          border-bottom: none !important;
          border: none !important;
        }
        .custom-data-table .rdt_TableBody .rdt_TableRow {
          border-bottom: none !important;
        }
        .custom-data-table .rdt_TableBody .rdt_TableCell {
          border-bottom: none !important;
        }
      `}</style>
      <DataTable
        columns={formatColumns}
        data={data}
        customStyles={mergedStyles}
        onRowClicked={onRowClicked}
        highlightOnHover
        noHeader
        loading={loading}
        pagination={false}
        responsive
      />
    </div>
  );
};

export default ReusableDataTable;
