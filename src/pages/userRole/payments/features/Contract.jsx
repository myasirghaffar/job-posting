import React from "react";

function Contract({
  projectName,
  status,
  type,
  milestoneTitle,
  invoiceId,
  jobId,
  paymentMethod,
  contractorName,
  platformFee,
  amount,
  paidDate,
}) {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-[#FEF3C7] text-[#B17444]";
      case "completed":
        return "bg-[#D1FAE5] text-[#39856E]";
      case "processing":
        return "bg-[#DBEAFE] text-[#1E40AF]";
      case "failed":
        return "bg-[#FEE2E2] text-[#DC2626]";
      case "refunded":
        return "bg-[#F3F4F6] text-[#6B7280]";
      default:
        return "bg-[#8D909233] text-[#8D9092]";
    }
  };

  return (
    <>
      <div className="px-4 sm:px-5 md:px-6 py-2">
        <div className="w-full p-6 mx-auto bg-[#F9FAFE] border border-[#0000001F] rounded-[16px] shadow-sm">
          {/* Contract Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-12 mb-2">
                <h6 className="text-xl font-medium text-[#2A2A2A]">
                  {projectName}
                </h6>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    status
                  )}`}
                >
                  {status}
                </span>
              </div>
              <p className="text-[#6B7280] text-[13px] mb-2">
                {milestoneTitle}
              </p>
            </div>
            <span className="px-2 py-1 bg-[#1D4ED81A] text-primary-500 text-xs font-medium rounded-full">
              {type}
            </span>
          </div>

          {/* Contract Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-secondary-500/80 mb-1">
                  Invoice
                </p>
                <p className="text-sm font-medium text-primary-500">
                  {invoiceId}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-secondary-500/80 mb-1">
                  Payment
                </p>
                <p className="text-sm font-medium text-primary-500">
                  {paymentMethod}
                </p>
              </div>
            </div>

            {/* Middle Column */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-secondary-500/80 mb-1">
                  Job ID
                </p>
                <p className="text-sm font-medium text-primary-500">{jobId}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-secondary-500/80 mb-1">
                  Payment
                </p>
                <p className="text-sm font-medium text-primary-500">
                  {paymentMethod}
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-secondary-500/80 mb-1">
                  Contractor
                </p>
                <p className="text-sm font-medium text-primary-500">
                  {contractorName}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-secondary-500/80 mb-1">
                  {platformFee}
                </p>
                <p className="text-lg font-semibold text-primary-500">
                  {amount}
                </p>
              </div>
            </div>

            {/* Far Right Column */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-secondary-500/80 mb-1">
                  Paid Date
                </p>
                <p className="text-sm font-medium text-primary-500">
                  {paidDate}
                </p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-start">
            <button className="px-6 py-3 bg-primary-500 text-white rounded-lg font-semibold text-sm font-poppins hover:bg-primary-600 transition-colors">
              Download Invoice
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contract;
