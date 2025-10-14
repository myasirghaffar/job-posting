import React from 'react'
import { 
  MyJobIcon, 
  MessageIcon, 
  BidsIcon, 
  RevenueIcon ,
  QuickActionIcon1,
  QuickActionIcon2,
  QuickActionIcon3,
  QuickActionIcon4
} from '../../../../assets/icons/icons'

const QuickAction = () => {
  const quickActions = [
    {
      title: "Post New Job",
      description: "Create new Job Listing",
      icon: QuickActionIcon1,
      link: "/user/new-job"
    },
    {
      title: "My Job",
      description: "View & Manage Jobs",
      icon: QuickActionIcon2,
      link: "/user/jobs"
    },
    {
      title: "Messages",
      description: "Chat with Contractors",
      icon: QuickActionIcon3,
      link: "/user/message"
    },
    {
      title: "Contractors",
      description: "Track Earnings & Bills",
      icon: QuickActionIcon4,
      link: "/user/my-contractors"
    }
  ]

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        {/* Quick Actions Heading */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Quick Actions
          </h2>
        </div>
        
        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon
            return (
              <div
                key={index}
                className="bg-[#F9FAFE] rounded-2xl py-4 px-3 sm:py-6 sm:px-4 shadow-sm border border-blue-500 hover:shadow-md transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center space-x-3">
                  {/* Icon with circular background */}
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
                      <IconComponent className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                      {action.title}
                    </h3>
                    <p className="text-xs text-gray-500 whitespace-nowrap overflow-hidden text-ellipsis">
                      {action.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default QuickAction
