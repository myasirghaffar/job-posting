import React from "react";
import {
  RatingsIcon,
  EyeIcon,
  MessageIcon,
} from "../../../../assets/icons/icons";

const ClientInfo = () => {
  const clientData = {
    name: "Alice Johnson",
    email: "alice.johnson@company.com",
    rating: 4.5,
    jobsPosted: 12,
    description:
      "Licensed general contractor with 15+ years experience in residential and commercial construction.",
    memberSince: "2022-03-15",
    contact: {
      email: "Carlos@rodiriguezcost.com",
      phone: "+1 (555) 987-6534",
      location: "Austin, TX",
    },
  };

  const handleViewFullProfile = () => {
    console.log("Viewing full profile for:", clientData.name);
  };

  const handleSendMessage = () => {
    console.log("Sending message to:", clientData.name);
  };

  return (
    <div className="w-full">
      <div className="space-y-6">
        {[1, 2].map((client, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B]"
          >
            <h3 className="text-xl font-medium text-secondary mb-4">
              Contractor's Info
            </h3>

            <div className="flex flex-col lg:flex-row lg:items-start gap-4">
              {/* Client Avatar */}
              <div className="w-16 h-16 bg-[#D9D9D9] rounded-full flex items-center justify-center flex-shrink-0 mx-auto lg:mx-0"></div>

              {/* Client Info */}
              <div className="flex-1 text-center lg:text-left">
                <h4 className="text-lg font-semibold text-secondary mb-1">
                  {clientData.name}
                </h4>
                <p className="text-[#979797] text-[0.8125rem] font-normal mb-2">
                  {clientData.email}
                </p>

                <div className="flex items-center justify-center lg:justify-start gap-1 mb-3">
                  <RatingsIcon className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-[0.8125rem] font-medium text-secondary">
                    {clientData.rating}
                  </span>
                  <span className="text-[#979797] text-[0.8125rem] font-normal">
                    {clientData.jobsPosted} jobs posted
                  </span>
                </div>

                <p className="text-[#979797] text-[0.8125rem] font-normal mb-2">
                  {clientData.description}
                </p>

                <p className="text-[#4B5563] text-md font-normal mb-4">
                  Member since {clientData.memberSince}
                </p>

                {/* Contact Details */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 pt-4">
                  <div className="text-center sm:text-left">
                    <p className="text-[#2A2A2AC7] text-sm font-normal mb-1">
                      Email:
                    </p>
                    <a
                      href={`mailto:${clientData.contact.email}`}
                      className="text-sm text-primary-500 hover:text-primary-600 underline font-medium"
                    >
                      {clientData.contact.email}
                    </a>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-[#2A2A2AC7] text-sm font-normal mb-1">
                      Phone:
                    </p>
                    <a
                      href={`tel:${clientData.contact.phone}`}
                      className="text-sm text-primary-500 hover:text-primary-600 underline font-medium"
                    >
                      {clientData.contact.phone}
                    </a>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-[#2A2A2AC7] text-sm font-normal mb-1">
                      Location:
                    </p>
                    <span className="text-sm text-primary-500 hover:text-primary-600 underline cursor-pointer font-medium">
                      {clientData.contact.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-row gap-2 justify-center">
                <button
                  onClick={handleViewFullProfile}
                  className="flex items-center justify-center gap-2 px-3 py-2 border border-primary-500 rounded-lg text-sm font-medium text-primary-500 hover:bg-primary-500/10 transition-colors flex-1 lg:flex-none"
                >
                  <EyeIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">View Full Profile</span>
                  <span className="sm:hidden">View</span>
                </button>
                <button
                  onClick={handleSendMessage}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors flex-1 lg:flex-none"
                >
                  <MessageIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Send Message</span>
                  <span className="sm:hidden">Message</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientInfo;
