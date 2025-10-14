import React from "react";
import { Calendar, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
// ✅ Done Icon
const DoneIcon = () => (
  <svg
    width="13"
    height="14"
    viewBox="0 0 13 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.5782 7.6092C11.1719 9.64045 9.64046 11.5528 7.49076 11.9804C5.34106 12.408 3.1596 11.408 2.0803 9.50038C1.001 7.59276 1.26745 5.20789 2.74115 3.58547C4.21486 1.96305 6.7032 1.51546 8.73445 2.32796"
      stroke="#1D4ED8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.67188 6.79688L6.70312 8.82812L11.5781 3.54688"
      stroke="#1D4ED8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ✅ Progress Icon
const ProgressIcon = () => (
  <svg
    width="13"
    height="14"
    viewBox="0 0 13 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.5 0.828125C9.97852 0.828125 12.7969 3.64648 12.7969 7.125C12.7969 10.6035 9.97852 13.4219 6.5 13.4219C3.02148 13.4219 0.203125 10.6035 0.203125 7.125C0.203125 3.64648 3.02148 0.828125 6.5 0.828125ZM6.5 12.2031C9.29297 12.2031 11.5781 9.94336 11.5781 7.125C11.5781 4.33203 9.29297 2.04688 6.5 2.04688C3.68164 2.04688 1.42188 4.33203 1.42188 7.125C1.42188 9.94336 3.68164 12.2031 6.5 12.2031ZM8.04883 9.5625L5.89062 7.98828C5.81445 7.9375 5.78906 7.83594 5.78906 7.75977V3.57031C5.78906 3.41797 5.91602 3.26562 6.09375 3.26562H6.90625C7.05859 3.26562 7.21094 3.41797 7.21094 3.57031V7.17578L8.88672 8.41992C9.03906 8.52148 9.06445 8.69922 8.96289 8.85156L8.48047 9.48633C8.37891 9.63867 8.20117 9.66406 8.04883 9.5625Z"
      fill="#2A2A2A"
      fillOpacity="0.6"
    />
  </svg>
);

// ✅ Reusable Card Component
function JobsDetails({ Heading, number, status }) {
  const navigate = useNavigate();
  // Milestones array
  const milestones = [
    { name: "Demolition", status: "done" },
    { name: "Plumbing & Electrical", status: "done" },
    { name: "Cabinet Installation", status: "progress" },
    { name: "Final Finishing", status: "progress" },
  ];

  let styles = "";

  switch (status) {
    case "Active":
      styles = "text-[#1D4ED8] bg-[#1D4ED81A] ";
      break;

    case "In Progress":
      styles = "text-[#B17444] bg-[#FEF3C7] ";
      break;

    case "Completed":
      styles = "text-[#39856E] bg-[#D1FAE5] ";

      break;

    default:
      styles = "text-gray-600 bg-gray-100 border border-gray-200";
  }
  return (
    <div className="px-4 sm:px-5 md:px-6 pb-6">
      <div className="bg-white rounded-[20px] p-6 border border-[#8D90922B]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h6 className="text-[1.25rem] font-medium font-poppins text-[#2A2A2A]">
            {Heading}
          </h6>
          <span
            className={`text-[0.625rem] font-semibold px-3 py-1 rounded-[45px] ${styles}`}
          >
            {status}
          </span>
        </div>

        {/* Info */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-[50px] mt-5">
          <div>
            <p className="text-[#2A2A2AC7] font-medium font-poppins text-[0.875rem]">
              Budget
            </p>
            <p className="text-blue-600 font-medium">$25.00</p>
          </div>
          <div>
            <p className="text-[#2A2A2AC7] font-medium font-poppins text-[0.875rem]">
              Bids
            </p>
            <p className="text-blue-600 font-medium">12</p>
          </div>
          <div>
            <p className="text-[#2A2A2AC7] font-medium font-poppins text-[0.875rem]">
              Posted
            </p>
            <p className="text-blue-600 font-medium">$13,234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobsDetails;
