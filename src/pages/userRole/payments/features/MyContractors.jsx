import React, { useState, useMemo } from "react";
import TableHeader from "../../../../components/JobPostingResuable/TableHeader";
import Contract from "./Contract";

const MyContractors = () => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    dateRange: "",
    types: "",
    curso: "",
  });

  // Contract data
  const contractsData = [
    {
      id: 1,
      projectName: "Kitchen Renovation",
      status: "Pending",
      type: "Milestone",
      milestoneTitle: "Project Kickoff & Planning - Milestone 1",
      invoiceId: "INV-2023-001",
      jobId: "JOB_1",
      paymentMethod: "Credit Card",
      contractorName: "Sarah Johnson",
      platformFee: "+$100.00 platform fee",
      amount: "$2,25.00",
      paidDate: "1/15/2024",
    },
    {
      id: 2,
      projectName: "Kitchen Renovation",
      status: "Completed",
      type: "Milestone",
      milestoneTitle: "Project Kickoff & Planning - Milestone 1",
      invoiceId: "INV-2023-001",
      jobId: "JOB_1",
      paymentMethod: "Credit Card",
      contractorName: "Sarah Johnson",
      platformFee: "+$100.00 platform fee",
      amount: "$2,25.00",
      paidDate: "1/15/2024",
    },
    {
      id: 3,
      projectName: "Bathroom Remodel",
      status: "Processing",
      type: "Deposit",
      milestoneTitle: "Initial Deposit Payment",
      invoiceId: "INV-2023-002",
      jobId: "JOB_2",
      paymentMethod: "Bank Transfer",
      contractorName: "Mike Wilson",
      platformFee: "+$150.00 platform fee",
      amount: "$3,500.00",
      paidDate: "2/20/2024",
    },
    {
      id: 4,
      projectName: "Living Room Update",
      status: "Completed",
      type: "Final Payment",
      milestoneTitle: "Final Installation - Milestone 3",
      invoiceId: "INV-2023-003",
      jobId: "JOB_3",
      paymentMethod: "Credit Card",
      contractorName: "Emily Davis",
      platformFee: "+$200.00 platform fee",
      amount: "$5,200.00",
      paidDate: "3/10/2024",
    },
    {
      id: 5,
      projectName: "HVAC Installation",
      status: "Failed",
      type: "Change Order",
      milestoneTitle: "System Installation - Milestone 1",
      invoiceId: "INV-2023-004",
      jobId: "JOB_4",
      paymentMethod: "Bank Transfer",
      contractorName: "John Smith",
      platformFee: "+$300.00 platform fee",
      amount: "$8,500.00",
      paidDate: "4/5/2024",
    },
    {
      id: 6,
      projectName: "Roof Repair",
      status: "Refunded",
      type: "Deposit",
      milestoneTitle: "Initial Deposit - Refunded",
      invoiceId: "INV-2023-005",
      jobId: "JOB_5",
      paymentMethod: "Credit Card",
      contractorName: "Tom Brown",
      platformFee: "+$50.00 platform fee",
      amount: "$1,200.00",
      paidDate: "5/1/2024",
    },
  ];

  // Filter contracts based on current filters
  const filteredContracts = useMemo(() => {
    return contractsData.filter((contract) => {
      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const searchableFields = [
          contract.projectName,
          contract.contractorName,
          contract.invoiceId,
          contract.jobId,
          contract.milestoneTitle,
        ];
        const matchesSearch = searchableFields.some((field) =>
          field.toLowerCase().includes(searchTerm)
        );
        if (!matchesSearch) return false;
      }

      // Status filter
      if (filters.status && contract.status !== filters.status) {
        return false;
      }

      // Types filter (payment type)
      if (filters.types && contract.type !== filters.types) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="w-full">
      <div className="bg-white rounded-t-xl">
        <TableHeader
          title={`My Contractors`}
          showRoleFilter={false}
          showStatusFilter={true}
          showTypesFilter={true}
          showRatingFilter={false}
          showSeverityFilter={false}
          showExportButton={false}
          filters={filters}
          setFilters={setFilters}
        />
        {filteredContracts.length > 0 ? (
          filteredContracts.map((contract) => (
            <Contract
              key={contract.id}
              projectName={contract.projectName}
              status={contract.status}
              type={contract.type}
              milestoneTitle={contract.milestoneTitle}
              invoiceId={contract.invoiceId}
              jobId={contract.jobId}
              paymentMethod={contract.paymentMethod}
              contractorName={contract.contractorName}
              platformFee={contract.platformFee}
              amount={contract.amount}
              paidDate={contract.paidDate}
            />
          ))
        ) : (
          <div className="p-8 text-center">
            <p className="text-gray-500">
              No contracts found matching your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyContractors;
