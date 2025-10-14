import React, { useState } from "react";
import { Search, Filter, ChevronDown } from "lucide-react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from "@react-pdf/renderer";

const TableHeader = ({
  title,
  filters,
  setFilters,
  showRoleFilter = true,
  showStatusFilter = false,
  showTypesFilter = false,
  showRatingFilter = false,
  showSeverityFilter = false,
  showExportButton = false,
  onExport,
  statusOptions = ["Completed", "Pending", "Processing", "Failed", "Refunded"],
  tableData = [],
  columns = [],
}) => {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  // PDF Styles
  const styles = StyleSheet.create({
    page: {
      flexDirection: "column",
      backgroundColor: "#FFFFFF",
      padding: 30,
    },
    title: {
      fontSize: 20,
      marginBottom: 20,
      textAlign: "center",
      fontWeight: "bold",
    },
    table: {
      display: "table",
      width: "auto",
      borderStyle: "solid",
      borderWidth: 1,
      borderColor: "#000",
    },
    tableRow: {
      flexDirection: "row",
      borderStyle: "solid",
      borderWidth: 1,
      borderColor: "#000",
      backgroundColor: "#f5f5f5",
    },
    tableRowData: {
      flexDirection: "row",
      borderStyle: "solid",
      borderWidth: 1,
      borderColor: "#000",
    },
    tableCol: {
      width: "16.66%",
      borderStyle: "solid",
      borderWidth: 1,
      borderColor: "#000",
      padding: 8,
    },
    tableColHeader: {
      width: "16.66%",
      borderStyle: "solid",
      borderWidth: 1,
      borderColor: "#000",
      padding: 8,
      backgroundColor: "#f0f0f0",
      fontWeight: "bold",
    },
    tableCell: {
      fontSize: 10,
      textAlign: "center",
    },
    tableCellHeader: {
      fontSize: 10,
      textAlign: "center",
      fontWeight: "bold",
    },
  });

  // PDF Document Component
  const PDFDocument = () => (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>{title || "Table Export"}</Text>

        {/* Table Header */}
        <View style={styles.tableRow}>
          {columns.map((col, index) => (
            <View key={index} style={styles.tableColHeader}>
              <Text style={styles.tableCellHeader}>{col.label}</Text>
            </View>
          ))}
        </View>

        {/* Table Data */}
        {tableData.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.tableRowData}>
            {columns.map((col, colIndex) => (
              <View key={colIndex} style={styles.tableCol}>
                <Text style={styles.tableCell}>
                  {col.customCellRenderer
                    ? col.customCellRenderer(row).props?.children?.toString() ||
                      row[col.key]?.toString() ||
                      "-"
                    : row[col.key]?.toString() || "-"}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </Page>
    </Document>
  );

  // Generate and download PDF
  const handleExportToPDF = async () => {
    try {
      if (!tableData || tableData.length === 0) {
        alert("No data available to export");
        return;
      }

      if (!columns || columns.length === 0) {
        alert("No columns available to export");
        return;
      }

      const blob = await pdf(PDFDocument()).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${title?.replace(/\s+/g, "_") || "table_export"}_${
        new Date().toISOString().split("T")[0]
      }.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again.");
    }
  };

  const handleSearchChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      search: value,
    }));
  };

  const toggleMobileSearch = () => {
    setIsMobileSearchOpen(!isMobileSearchOpen);
  };

  const handleChange = (event) => {
    const value = event.target.value;
    const name = event.target.name;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div>
      <div className="p-4 sm:p-5 md:p-6">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {title && (
            <h1 className="text-lg font-semibold text-secondary">{title}</h1>
          )}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Bar - Desktop Full / Mobile Icon */}
            <div className="flex items-center relative">
              {/* Desktop Search Bar */}
              <div className="hidden sm:block relative w-72 md:w-80 lg:w-80">
                <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#2B3674]" />
                <input
                  type="text"
                  placeholder="Search"
                  value={filters?.search || ""}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm font-medium text-gray-700 bg-primary-50 border-none rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all duration-200 placeholder:text-[#8F9BBA]"
                />
                {filters?.search && (
                  <button
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, search: "" }))
                    }
                    className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#8F9BBA] hover:text-red-500 transition-colors"
                    title="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Mobile Search Icon */}
              <div className="block sm:hidden">
                <button
                  onClick={toggleMobileSearch}
                  className="w-10 h-10 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors rounded-full"
                >
                  <Search className="w-5 h-5 text-[#2B3674]" />
                </button>
              </div>
            </div>

            {/* Filter Dropdowns */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Status Filter Button */}
              {showStatusFilter && (
                <div className="relative">
                  <button className="flex items-center gap-1.5 sm:gap-2 bg-primary text-white rounded-lg px-3 sm:px-4 py-3 sm:py-3 text-xs sm:text-sm font-medium shadow-md hover:bg-primary/90 transition-colors min-w-[100px] sm:min-w-[120px]">
                    <Filter className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                    <span className="truncate">
                      {filters?.status || "All Status"}
                    </span>
                    <ChevronDown className="w-3.5 sm:w-4 h-3.5 sm:h-4 ml-auto" />
                  </button>
                  <select
                    name="status"
                    value={filters?.status || ""}
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  >
                    <option value="">All Status</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Failed">Failed</option>
                    <option value="Refunded">Refunded</option>
                  </select>
                </div>
              )}

              {/* Role Filter Button */}
              {showRoleFilter && (
                <div className="relative">
                  <button className="flex items-center gap-1.5 sm:gap-2 bg-primary text-white rounded-lg px-3 sm:px-4 py-3 sm:py-3 text-xs sm:text-sm font-medium shadow-md hover:bg-primary/90 transition-colors min-w-[100px] sm:min-w-[120px]">
                    <Filter className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                    <span className="truncate">
                      {filters?.role || "All Roles"}
                    </span>
                    <ChevronDown className="w-3.5 sm:w-4 h-3.5 sm:h-4 ml-auto" />
                  </button>
                  <select
                    name="role"
                    value={filters?.role || ""}
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  >
                    <option value="">All Roles</option>
                    <option value="Client">Client</option>
                    <option value="Freelancer">Freelancer</option>
                    <option value="Admin">Admin</option>
                    <option value="Manager">Manager</option>
                  </select>
                </div>
              )}

              {/* Types Filter Button */}
              {showTypesFilter && (
                <div className="relative">
                  <button className="flex items-center gap-1.5 sm:gap-2 bg-primary text-white rounded-lg px-3 sm:px-4 py-3 sm:py-3 text-xs sm:text-sm font-medium shadow-md hover:bg-primary/90 transition-colors min-w-[100px] sm:min-w-[120px]">
                    <Filter className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                    <span className="truncate">
                      {filters?.types || "All Types"}
                    </span>
                    <ChevronDown className="w-3.5 sm:w-4 h-3.5 sm:h-4 ml-auto" />
                  </button>
                  <select
                    name="types"
                    value={filters?.types || ""}
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  >
                    <option value="">All Types</option>
                    <option value="Milestone">Milestone</option>
                    <option value="Deposit">Deposit</option>
                    <option value="Change Order">Change Order</option>
                    <option value="Final Payment">Final Payment</option>
                  </select>
                </div>
              )}

              {/* Rating Filter Button */}
              {showRatingFilter && (
                <div className="relative">
                  <button className="flex items-center gap-1.5 sm:gap-2 bg-primary text-white rounded-lg px-3 sm:px-4 py-3 sm:py-3 text-xs sm:text-sm font-medium shadow-md hover:bg-primary/90 transition-colors min-w-[100px] sm:min-w-[120px]">
                    <Filter className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                    <span className="truncate">
                      {filters?.rating || "All Rating"}
                    </span>
                    <ChevronDown className="w-3.5 sm:w-4 h-3.5 sm:h-4 ml-auto" />
                  </button>
                  <select
                    name="rating"
                    value={filters?.rating || ""}
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  >
                    <option value="">All Rating</option>
                    <option value="1">1 Star</option>
                    <option value="2">2 Star</option>
                    <option value="3">3 Star</option>
                    <option value="4">4 Star</option>
                    <option value="5">5 Star</option>
                  </select>
                </div>
              )}

              {/* Severity Filter Button */}
              {showSeverityFilter && (
                <div className="relative">
                  <button className="flex items-center gap-1.5 sm:gap-2 bg-primary text-white rounded-lg px-3 sm:px-4 py-3 sm:py-3 text-xs sm:text-sm font-medium shadow-md hover:bg-primary/90 transition-colors min-w-[100px] sm:min-w-[120px]">
                    <Filter className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                    <span className="truncate">
                      {filters?.severity || "All Severity"}
                    </span>
                    <ChevronDown className="w-3.5 sm:w-4 h-3.5 sm:h-4 ml-auto" />
                  </button>
                  <select
                    name="severity"
                    value={filters?.severity || ""}
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  >
                    <option value="">All Severity</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              )}

              {/* Export Button */}
              {showExportButton && (
                <div className="relative">
                  <button
                    onClick={onExport || handleExportToPDF}
                    className="flex items-center justify-center gap-1.5  sm:gap-2 bg-primary text-white rounded-lg px-3 sm:px-4 py-3 sm:py-3 text-xs sm:text-sm font-medium shadow-md hover:bg-primary/90 transition-colors min-w-[100px] sm:min-w-[120px]"
                  >
                    <span className="truncate ">Export</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar - Appears when search icon is clicked */}
      {isMobileSearchOpen && (
        <div className="block sm:hidden px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#2B3674]" />
            <input
              type="text"
              placeholder="Search"
              value={filters?.search || ""}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-12 pr-12 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all duration-200 placeholder:text-[#8F9BBA]"
              autoFocus
            />
            <button
              onClick={toggleMobileSearch}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TableHeader;
