import React, {useState} from "react";
import { IoIosNotifications } from "react-icons/io";
import { useNavigate } from "react-router-dom";


const ServiceArea = () => {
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
            Service Area Setting
          </h1>
        </div>


        {/* Notification Preferences Card */}
        <div className="bg-[#F9FAFB] rounded-lg shadow-sm p-6 mb-6">


          {/* Notification Settings */}
          <div className="space-y-6">
            {/* Push Notifications */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-gray-900 text-[1.25rem] font-poppins font-medium mb-4">
                Remote Service
                </h3>
                <p className="text-gray-600 text-base font-poppins">
                Offer services remotely without location restrictions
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

            {/* Enable Remote Service */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-gray-900 text-[1.125rem] font-poppins font-medium mb-4">
                  Enable Remote Service
                </h3>
                <p className="text-gray-600 text-base font-poppins">
                  Receive updates via email
                </p>
              </div>
              
            </div>
          </div>
        </div>


{/* Zip Codes & Cities Served */}
<div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-6 mb-6">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-[1.25rem] font-medium font-poppins text-gray-900 mb-2">
              Zip Codes & Cities Served
            </h2>
            <p className="text-gray-600 text-base font-poppins">
              Add or remove specific locations where you provide <br />services
            </p>
          </div>

          {/* Input Field for Adding Locations */}
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Enter ZIP Code or City"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-4 py-5 pr-12 border border-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
            <button 
              onClick={addLocation}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-primary hover:bg-blue-700 text-white px-2 py-2 rounded-lg flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </div>

          {/* Current Service Area */}
          <div>
            <h3 className="text-base font-poppins font-semibold text-gray-900 mb-4">
              Current Service Area
            </h3>
            
            {/* Location Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {locations.map((location, index) => (
                <div key={index} className="bg-[#1D4ED81A] text-gray-800 px-2 py-1 rounded-full flex items-center gap-2 text-xs font-poppins font-medium">
                  <span>{location}</span>
                  <button 
                    onClick={() => removeLocation(location)}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Locations Count */}
            <p className="text-gray-600 text-base">
              {locations.length} location{locations.length !== 1 ? 's' : ''} configured
            </p>
          </div>
        </div>


 {/* Policy Summary Card */}
 <div className="bg-[#F9FAFB] rounded-2xl shadow-sm p-4 sm:p-6 mb-6">
          <h2 className="text-[1.25rem] sm:text-xl font-medium font-poppins text-gray-900 mb-3">
            Policy Summary
          </h2>
          <p className="text-gray-600 text-base mb-4 sm:text-base font-poppins">
            Clients will be charged ${feeAmount} for cancellations made within{" "}
            {timeWindow} of their scheduled booking.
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

export default ServiceArea;
