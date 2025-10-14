import React from "react";
import { RatingsIcon } from "../../../../assets/icons/icons";

const ContractorInfo = ({ bidData }) => {
  const contractorData = {
    name: "Alice Johnson",
    email: "alice.johnson@company.com",
    rating: 4.5,
    description:
      "Licensed general contractor with 15+ years experience in residential and commercial construction.",
    skills: ["Plumbing", "Kitchen Renovation", "Bathroom Renovation"],
    contact: {
      email: "Carlos@rodiriguezcost.com",
      phone: "+1 (555) 987-6534",
      location: "Austin, TX",
    },
    stats: {
      completionRate: "97.8%",
      totalJobs: 87,
      completedJobs: 85,
      averageRating: "4.5/5.0",
    },
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[60%_38%] gap-6 h-full">
        {/* Left Column - Contractor's Info */}
        <div className="h-full">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B] h-full flex flex-col">
            <h3 className="text-xl font-medium text-secondary mb-4">
              Contractor's Info
            </h3>

            <div className="flex items-start gap-4 flex-1">
              <div className="w-16 h-16 bg-[#D9D9D9] rounded-full flex items-center justify-center">
                {/* <div className="w-12 h-12 bg-gray-300 rounded-full"></div> */}
              </div>

              <div className="flex-1 flex flex-col">
                <h4 className="text-sm font-semibold text-secondary">
                  {contractorData.name}
                </h4>
                <p className="text-[#9CA3AF] text-xs font-normal mb-2">
                  {contractorData.email}
                </p>

                <div className="flex items-center gap-1 mb-3">
                  <RatingsIcon className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-xs font-medium text-secondary/50">
                    {contractorData.rating}
                  </span>
                </div>

                <p className="text-[#9CA3AF] text-xs font-normal mb-4 flex-1">
                  {contractorData.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {contractorData.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-[#1D4ED81A] text-[#1D4ED8] text-xs font-semibold rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 gap-4 pt-4 border-t border-[#8D90922B]">
              <div>
                <p className="text-[#2A2A2AC7] text-sm font-medium mb-1">
                  Email:
                </p>
                <a
                  href={`mailto:${contractorData.contact.email}`}
                  className="text-xs text-primary-500 hover:text-primary-600 font-medium"
                >
                  {contractorData.contact.email}
                </a>
              </div>
              <div>
                <p className="text-[#2A2A2AC7] text-sm font-medium mb-1">
                  Phone:
                </p>
                <a
                  href={`tel:${contractorData.contact.phone}`}
                  className="text-xs text-primary-500 hover:text-primary-600 font-medium"
                >
                  {contractorData.contact.phone}
                </a>
              </div>
              <div>
                <p className="text-[#2A2A2AC7] text-sm font-medium mb-1">
                  Location:
                </p>
                <span className="text-xs text-primary-500 hover:text-primary-600 cursor-pointer font-medium">
                  {contractorData.contact.location}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Performance Statistics */}
        <div className="h-full">
          <div className="bg-[#F9FAFB] rounded-xl p-6 shadow-sm border border-[#2A2A2A08] h-full flex flex-col">
            <h3 className="text-xl font-semibold text-secondary mb-4">
              Performance Statistics
            </h3>

            <div className="space-y-4 flex-1">
              <div className="flex justify-between items-center">
                <span className="text-[#979797] text-xs font-normal">
                  Completion Rate:
                </span>
                <span className="font-medium text-[0.8125rem] text-secondary">
                  {contractorData.stats.completionRate}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#979797] text-xs font-normal">
                  Total Jobs:
                </span>
                <span className="font-medium text-[0.8125rem] text-secondary">
                  {contractorData.stats.totalJobs}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#979797] text-xs font-normal">
                  Completed Jobs:
                </span>
                <span className="font-medium text-[0.8125rem] text-secondary">
                  {contractorData.stats.completedJobs}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#979797] text-xs font-normal">
                  Average Rating:
                </span>
                <span className="font-medium text-[0.8125rem] text-secondary">
                  {contractorData.stats.averageRating}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Reviews Section */}
      <div className="flex flex-col gap-6 w-full">
        <div className="space-y-4">
          {[1, 2].map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B]"
            >
              <h3 className="text-xl font-medium text-secondary mb-4">
                Review
              </h3>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <RatingsIcon
                      key={star}
                      className={`w-4 h-4 ${
                        star <= 4
                          ? "text-yellow-500 fill-current"
                          : "text-gray-300 fill-current"
                      }`}
                    />
                  ))}
                </div>
                <span className="flex items-center gap-4">
                  <span className="text-xs text-primary font-semibold">
                    4.5
                  </span>{" "}
                  <span className="text-sm font-medium text-secondary">
                    Maria Santtos
                  </span>{" "}
                  <span className="text-xs font-normal text-secondary/60">
                    23 Reviews
                  </span>
                </span>
              </div>

              <h4 className="text-md font-semibold text-secondary mb-2">
                Master Bathroom Renovation
              </h4>
              <p className="text-[#2A2A2A99] text-[0.8125rem] font-normal leading-relaxed">
                Crafted from premium natural stone, our granite slabs combine
                timeless beauty with exceptional durability. Featuring a
                polished finish that enhances the stone's rich patterns and
                colors.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContractorInfo;
