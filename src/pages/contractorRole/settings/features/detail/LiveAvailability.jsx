import React, {useState} from "react";
import { IoIosNotifications } from "react-icons/io";
import { useNavigate } from "react-router-dom";


const LiveAvailability = () => {
  const navigate = useNavigate();
  const [isEnabled, setIsEnabled] = useState(true);
  const [timeWindow, setTimeWindow] = useState("24 hours");
  const [feeAmount, setFeeAmount] = useState("50");
  
  // Notification preferences state
  const [pushNotifications, setPushNotifications] = useState(false);
  const [remoteService, setRemoteService] = useState(false);
  
  // Service area state
  const [newLocation, setNewLocation] = useState("");
  const [locations, setLocations] = useState([
    "10001",
    "10001", 
    "10001",
    "New York"
  ]);
  
  // Toggle functions
  const togglePushNotifications = () => {
    setPushNotifications(!pushNotifications);
  };
  
  const toggleRemoteService = () => {
    setRemoteService(!remoteService);
  };
  
  // Add location function
  const addLocation = () => {
    if (newLocation.trim() && !locations.includes(newLocation.trim())) {
      setLocations([...locations, newLocation.trim()]);
      setNewLocation("");
    }
  };
  
  // Remove location function
  const removeLocation = (locationToRemove) => {
    setLocations(locations.filter(location => location !== locationToRemove));
  };
  
  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addLocation();
    }
  };
  return (
    <div className="bg-white rounded-2xl  m-4 sm:m-6 lg:m-8 p-8 sm:p-6">
      <div className="max-w-none xl:max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          {/* Back Button */}
          <div className="mb-4">
            <button
              onClick={() => navigate('/contractor/settings')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 group"
            >
              <div className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:scale-105">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <span className="text-sm font-medium font-poppins hidden sm:block">Back to Settings</span>
            </button>
          </div>
          
          {/* Title */}
          <h1 className="text-[1.25rem] sm:text-[1.25rem] lg:text-[1.25rem] font-medium font-poppins text-gray-900">
            Live Availability Toggle
          </h1>
        </div>


        {/* Notification Preferences Card */}
        <div className="bg-[#F9FAFB] rounded-lg shadow-sm p-6 mb-6">


          {/* Notification Settings */}
          <div className="space-y-6">
            {/* Available Now */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-gray-900 text-[1.25rem] font-poppins font-medium mb-4">
                Available Now
                </h3>
                <p className="text-gray-600 text-base font-poppins">
                Toogle your availability status
                </p>
              </div>
              <div className="flex-shrink-0">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={pushNotifications}
                    onChange={togglePushNotifications}
                  />
                  <div className={`w-12 h-6 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white peer-checked:after:border-4 after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-transparent after:border-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-sm ${
                    pushNotifications ? 'bg-primary' : 'bg-gray-300'
                  }`}></div>
                </label>
              </div>
            </div>

            {/* Time Remaining Section - Conditional */}
            {pushNotifications && (
              <div className="bg-white rounded-lg shadow-sm p-4 mt-4">
                <h4 className="text-gray-900 text-sm font-base font-poppins mb-3">
                  Time Remaining
                </h4>
                <div className="text-[1.25rem] font-medium font-poppins text-blue-600 mb-2">
                  1h 59m 44s
                </div>
                <p className="text-gray-600 text-[13px] font-poppins">
                  Auto-reset when timer expires
                </p>
              </div>
            )}

          </div>
        </div>


{/* Duration Selector */}
<div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6 mb-6">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-[1.25rem] sm:text-[1.25rem] font-medium font-poppins text-gray-900 mb-2">
              Duration Selector
            </h2>
            <p className="text-gray-600 text-base font-poppins">
              Set how long you want to stay available
            </p>
          </div>

          {/* Availability Duration Section */}
          <div>
            <h3 className="text-base font-poppins font-semibold text-gray-900 mb-4">
              Availability Duration
            </h3>
            
            {/* Dropdown Input */}
            <div className="relative mb-4">
              <select
                value={timeWindow}
                onChange={(e) => setTimeWindow(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
              >
                <option value="1 hour">1 hour</option>
                <option value="2 hours">2 hours</option>
                <option value="4 hours">4 hours</option>
                <option value="8 hours">8 hours</option>
                <option value="12 hours">12 hours</option>
                <option value="24 hours">24 hours</option>
                <option value="48 hours">48 hours</option>
              </select>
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
            
            {/* Description */}
            <p className="text-gray-600 text-base font-poppins">
              Choose duration before going available
            </p>
          </div>
        </div>


 {/* Policy Summary Card */}
 <div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6 mb-6">
          <h2 className="text-[1.25rem] sm:text-[1.25rem] font-medium font-poppins text-gray-900 mb-3">
          Auto Reset
          </h2>
          <p className="text-gray-600 text-base mb-4 sm:text-base font-poppins">
          You will automatically go offline when your selected duration expires. This ensures you don't miss important commitments or stay available longer than intended.
          </p>
        </div>

{/* Save Policy Button */}
<div className="flex justify-center sm:justify-end">
          <button className="bg-primary hover:bg-blue-700 text-white px-6 font-base font-poppins sm:px-10 py-2 sm:py-3 rounded-lg font-bold transition-colors duration-200 w-full sm:w-auto">
            Save Setting
          </button>
        </div>

      </div>
    </div>
  );
};

export default LiveAvailability;
