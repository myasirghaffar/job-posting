import React from "react";
import {
  RatingsIcon,
  EyeIcon,
  MessageIcon,
} from "../../../../assets/icons/icons";

const Bids = ({ jobData }) => {
  const bids = [
    {
      id: 1,
      contractorName: "Alice Johnson",
      email: "alice.johnson@company.com",
      rating: 4.5,
      description:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      skills: ["Plumbing", "Kitchen Renovation", "Bathroom Renovation"],
      bidAmount: 15000,
      timeline: "6 weeks",
    },
    {
      id: 2,
      contractorName: "Alice Johnson",
      email: "alice.johnson@company.com",
      rating: 4.5,
      description:
        "Licensed general contractor with 15+ years experience in residential and commercial construction.",
      skills: ["Plumbing", "Kitchen Renovation", "Bathroom Renovation"],
      bidAmount: 15000,
      timeline: "6 weeks",
    },
  ];

  const handleViewProfile = (bid) => {
    console.log("Viewing profile for:", bid.contractorName);
  };

  const handleSendMessage = (bid) => {
    console.log("Sending message to:", bid.contractorName);
  };

  const handleAcceptBid = (bid) => {
    console.log("Accepting bid from:", bid.contractorName);
  };

  const handleRejectBid = (bid) => {
    console.log("Rejecting bid from:", bid.contractorName);
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-medium text-secondary mb-2">
          Received Bids
        </h3>
        <p className="text-[#2A2A2AB0] text-sm font-normal">
          All bids submitted for this job
        </p>
      </div>

      <div className="space-y-4">
        {bids.map((bid) => (
          <div
            key={bid.id}
            className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B]"
          >
            <div className="flex flex-col lg:flex-row lg:items-start gap-4">
              {/* Contractor Avatar */}
              <div className="w-16 h-16 bg-[#D9D9D9] rounded-full flex items-center justify-center flex-shrink-0 mx-auto lg:mx-0"></div>

              {/* Contractor Info */}
              <div className="flex-1 text-center lg:text-left">
                <h4 className="text-lg font-semibold text-secondary mb-1">
                  {bid.contractorName}
                </h4>
                <p className="text-[#979797] text-[0.8125rem] font-normal mb-2">
                  {bid.email}
                </p>

                <div className="flex items-center justify-center lg:justify-start gap-1 mb-3">
                  <RatingsIcon className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-[0.8125rem] font-medium text-secondary">
                    {bid.rating}
                  </span>
                </div>

                <p className="text-[#979797] text-[0.8125rem] font-normal mb-4">
                  {bid.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4 justify-center lg:justify-start">
                  {bid.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-[#1D4ED81A] text-[#1D4ED8] text-xs font-semibold rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Bid Details */}
                <div className="flex flex-row items-center justify-center md:justify-start gap-4 sm:gap-6 mb-4">
                  <div className="text-center sm:text-left">
                    <span className="text-[#979797] text-xs font-normal">
                      Bid Amount:
                    </span>
                    <div className="text-blue-600 font-medium text-[0.8125rem]">
                      ${bid.bidAmount.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <span className="text-[#979797] text-xs font-normal">
                      Timeline:
                    </span>
                    <div className="text-blue-600 font-medium text-[0.8125rem]">
                      {bid.timeline}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col lg:flex-col gap-2 justify-center lg:justify-start">
                {/* First Row - 2 buttons */}
                <div className="flex flex-row gap-2 lg:flex-col lg:gap-2">
                  <button
                    onClick={() => handleViewProfile(bid)}
                    className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors flex-1 lg:flex-none"
                  >
                    <EyeIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">View Profile</span>
                    <span className="sm:hidden">View</span>
                  </button>
                  <button
                    onClick={() => handleSendMessage(bid)}
                    className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors flex-1 lg:flex-none"
                  >
                    <MessageIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Send Message</span>
                    <span className="sm:hidden">Message</span>
                  </button>
                </div>

                {/* Second Row - 2 buttons */}
                <div className="flex flex-row gap-2 lg:flex-col lg:gap-2">
                  <button
                    onClick={() => handleAcceptBid(bid)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors flex-1 lg:flex-none"
                  >
                    Accept Bid
                  </button>
                  <button
                    onClick={() => handleRejectBid(bid)}
                    className="px-3 py-2 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition-colors flex-1 lg:flex-none"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bids;
