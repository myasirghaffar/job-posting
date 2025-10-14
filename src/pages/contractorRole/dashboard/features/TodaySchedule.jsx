import React, { useState } from 'react'
import TableHeader from '../../../../components/JobPostingResuable/TableHeader'

const TodaySchedule = () => {
  // State for filters
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    dateRange: "",
    turmas: "",
    curso: "",
  });

  // Status filter options - TableHeader expects array of strings
  const statusOptions = ["Pending", "Complete", "Active", "Bids Left"];


  const scheduleItems = [
    {
      id: 1,
      title: "Kitchen Renovation - Phase 2",
      location: "Downtown",
      time: "10:00-13:00",
      status: "Pending"
    },
    {
      id: 2,
      title: "Bathroom Remodeling",
      location: "Uptown",
      time: "14:00-17:00",
      status: "Complete"
    },
    {
      id: 3,
      title: "Living Room Design",
      location: "Midtown",
      time: "09:00-12:00",
      status: "Active"
    },
    {
      id: 4,
      title: "Office Renovation",
      location: "Business District",
      time: "11:00-15:00",
      status: "Bids Left"
    },
    {
      id: 5,
      title: "Garden Landscaping",
      location: "Suburbs",
      time: "08:00-11:00",
      status: "Pending"
    },
    {
      id: 6,
      title: "Pool Installation",
      location: "Residential Area",
      time: "13:00-16:00",
      status: "Complete"
    },
    {
      id: 7,
      title: "Deck Construction",
      location: "Waterfront",
      time: "07:00-10:00",
      status: "Active"
    },
    {
      id: 8,
      title: "Roof Repair",
      location: "Historic District",
      time: "12:00-15:00",
      status: "Bids Left"
    }
  ]

  // Filter schedule items based on selected status and search
  const filteredScheduleItems = scheduleItems.filter(item => {
    // Filter by status if selected
    const statusMatch = !filters.status || item.status === filters.status;
    
    // Filter by search term if provided
    const searchMatch = !filters.search || 
      item.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.location.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.time.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.status.toLowerCase().includes(filters.search.toLowerCase());
    
    return statusMatch && searchMatch;
  });

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        {/* Today's Schedule Heading */}
        <div className="mb-6">
          {/* <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Today's Schedule
          </h2> */}

<TableHeader
          title={`Today's Schedule`}
          filters={filters}
          setFilters={setFilters}
          showRoleFilter={false}
          showStatusFilter={true}
          showTypesFilter={false}
          showRatingFilter={false}
          showExportButton={false}
          showSeverityFilter={false}
          statusOptions={statusOptions}

        />
        


        </div>
        
        {/* Schedule Items */}
        <div className="space-y-4">
          {filteredScheduleItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#F4F7FE80] rounded-2xl py-4 px-4 sm:py-6 sm:px-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                  {/* Left Section - Icon */}
                  <div className="flex items-center space-x-4">
                    
                  
                  {/* Middle Section - Text Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {item.location}
                    </p>
                  </div>
                </div>
                
                {/* Right Section - Time & Icon */}
                <div className="flex items-center space-x-2">
                  {/* <div className="w-2 h-2 bg-[#00B383] rounded-full"></div> */}
                  <div className="flex-shrink-0">
                      <div className="w-4 h-4 border-4 border-[#00B383] rounded-full bg-transparent">
                      </div>
                    </div>
                  <span className="text-base text-gray-900 font-medium">
                    {item.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TodaySchedule
