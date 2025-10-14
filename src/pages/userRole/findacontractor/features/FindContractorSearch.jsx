import React, { useState } from "react";

const FindContractorSearch = () => {
  const [zipCode, setZipCode] = useState("");
  const [specialty, setSpecialty] = useState("All Specialties");

  const handleSearch = () => {
    // Handle search logic here
    console.log("Searching for contractors:", { zipCode, specialty });
  };

  return (
    <div className="bg-white py-8">
      <h2 className="text-xl font-medium text-secondary mb-6">
        Find A Contractor
      </h2>

      <div className="space-y-4">
        {/* Search Inputs */}
        <div className="grid grid-cols-1 gap-4">
          {/* ZIP Code Input */}
          <div>
            <input
              type="text"
              placeholder="Enter ZIP Code"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#00000008] rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-secondary font-poppins"
            />
          </div>

          {/* Specialties Dropdown */}
          <div className="relative">
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#00000008] rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none placeholder:text-secondary font-poppins"
            >
              <option value="All Specialties">All Specialties</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Electrical">Electrical</option>
              <option value="HVAC">HVAC</option>
              <option value="Roofing">Roofing</option>
              <option value="Flooring">Flooring</option>
              <option value="Painting">Painting</option>
              <option value="General Contractor">General Contractor</option>
            </select>
            {/* Dropdown Arrow */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="w-full md:w-auto bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors font-poppins"
        >
          Search Now
        </button>
      </div>
    </div>
  );
};

export default FindContractorSearch;
