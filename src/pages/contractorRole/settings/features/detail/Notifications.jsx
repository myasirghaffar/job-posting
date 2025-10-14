import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

const Notifications = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const allNotifications = [
    // Job related notifications
    {
      id: 1,
      title: "New Kitchen Remodel Project",
      description: "Sarah Johnson posted a new kitchen renovation project in your area",
      type: "Job",
      time: "2 hours ago",
      icon: "building",
      iconColor: "bg-blue-100",
      iconTextColor: "text-blue-600",
      tagColor: "bg-blue-100",
      tagTextColor: "text-blue-600"
    },
    {
      id: 2,
      title: "Bathroom Renovation Available",
      description: "Mike Wilson posted a bathroom renovation project in downtown area",
      type: "Job",
      time: "4 hours ago",
      icon: "building",
      iconColor: "bg-blue-100",
      iconTextColor: "text-blue-600",
      tagColor: "bg-blue-100",
      tagTextColor: "text-blue-600"
    },
    {
      id: 3,
      title: "Office Space Remodeling",
      description: "Lisa Brown needs help with office space renovation project",
      type: "Job",
      time: "6 hours ago",
      icon: "building",
      iconColor: "bg-blue-100",
      iconTextColor: "text-blue-600",
      tagColor: "bg-blue-100",
      tagTextColor: "text-blue-600"
    },
    // Bid related notifications
    {
      id: 4,
      title: "Bid Accepted!",
      description: "Your bid for the bathroom renovation project has been accepted",
      type: "Bid",
      time: "1 hour ago",
      icon: "dollar",
      iconColor: "bg-[#E6F9F0]",
      iconTextColor: "text-green-600",
      tagColor: "bg-[#E6F9F0]",
      tagTextColor: "text-green-600"
    },
    {
      id: 5,
      title: "Bid Rejected",
      description: "Your bid for the kitchen project was not selected this time",
      type: "Bid",
      time: "3 hours ago",
      icon: "dollar",
      iconColor: "bg-red-100",
      iconTextColor: "text-red-600",
      tagColor: "bg-red-100",
      tagTextColor: "text-red-600"
    },
    {
      id: 6,
      title: "Bid Under Review",
      description: "Your bid for the office renovation is currently being reviewed",
      type: "Bid",
      time: "5 hours ago",
      icon: "dollar",
      iconColor: "bg-yellow-100",
      iconTextColor: "text-yellow-600",
      tagColor: "bg-yellow-100",
      tagTextColor: "text-yellow-600"
    },
    // Message related notifications
    {
      id: 7,
      title: "New Message from Sara Johnson",
      description: "You have received a new message regarding your recent project",
      type: "Message",
      time: "30 minutes ago",
      icon: "message",
      iconColor: "bg-purple-100",
      iconTextColor: "text-purple-600",
      tagColor: "bg-purple-100",
      tagTextColor: "text-purple-600"
    },
    {
      id: 8,
      title: "Message from Mike Wilson",
      description: "Client wants to discuss project timeline and budget",
      type: "Message",
      time: "1 hour ago",
      icon: "message",
      iconColor: "bg-purple-100",
      iconTextColor: "text-purple-600",
      tagColor: "bg-purple-100",
      tagTextColor: "text-purple-600"
    },
    {
      id: 9,
      title: "Urgent Message from Lisa Brown",
      description: "Client needs immediate response about material selection",
      type: "Message",
      time: "2 hours ago",
      icon: "message",
      iconColor: "bg-purple-100",
      iconTextColor: "text-purple-600",
      tagColor: "bg-purple-100",
      tagTextColor: "text-purple-600"
    }
  ];


  const getCurrentNotifications = () => {
    switch (activeTab) {
      case 'All':
        return allNotifications;
      case 'Jobs':
        return allNotifications.filter(notification => notification.type === 'Job');
      case 'Bids':
        return allNotifications.filter(notification => notification.type === 'Bid');
      case 'Messages':
        return allNotifications.filter(notification => notification.type === 'Message');   
      default:
        return allNotifications;
    }
  };

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'building':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.5 4V4.5C15.5 4.65625 15.375 4.75 15.25 4.75H14.5V5.125C14.5 5.34375 14.3125 5.5 14.125 5.5H1.875C1.65625 5.5 1.5 5.34375 1.5 5.125V4.75H0.75C0.59375 4.75 0.5 4.65625 0.5 4.5V4C0.5 3.90625 0.5625 3.8125 0.625 3.78125L7.875 1.03125C7.90625 1.03125 7.9375 1.03125 7.96875 1.03125C8.03125 1.03125 8.0625 1.03125 8.09375 1.03125L15.3438 3.78125C15.4062 3.8125 15.5 3.90625 15.5 4ZM14.75 13.5C15.1562 13.5 15.5 13.8438 15.5 14.25V14.75C15.5 14.9062 15.375 15 15.25 15H0.75C0.59375 15 0.5 14.9062 0.5 14.75V14.25C0.5 13.8438 0.8125 13.5 1.25 13.5H14.75ZM3 6H5V12H7V6H9V12H11V6H13V12H14.125C14.3125 12 14.5 12.1875 14.5 12.375V13H1.5V12.375C1.5 12.1875 1.65625 12 1.875 12H3V6Z" fill="#3B82F6"/>
</svg>

        );
      case 'dollar':
        return (
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.048 14.3102C3.35467 14.2889 2.736 14.2249 2.192 14.1182C1.648 14.0009 1.152 13.8409 0.704 13.6382V11.5742C1.14133 11.7875 1.66933 11.9849 2.288 12.1662C2.90667 12.3369 3.49333 12.4382 4.048 12.4702V10.0542C3.42933 9.80886 2.90133 9.57419 2.464 9.35019C2.03733 9.12619 1.69067 8.89153 1.424 8.64619C1.168 8.3902 0.981333 8.11286 0.864 7.8142C0.746667 7.50486 0.688 7.15286 0.688 6.75819C0.688 6.22486 0.826667 5.76619 1.104 5.38219C1.392 4.98753 1.78667 4.67286 2.288 4.4382C2.8 4.20353 3.38667 4.05953 4.048 4.0062V2.80619H5.12V3.97419C5.71733 3.99553 6.27733 4.06486 6.8 4.18219C7.33333 4.29953 7.85067 4.47019 8.352 4.69419L7.616 6.5182C7.18933 6.33686 6.75733 6.19819 6.32 6.10219C5.89333 6.00619 5.49333 5.94219 5.12 5.9102V8.21419C5.696 8.42753 6.24533 8.6622 6.768 8.9182C7.29067 9.16353 7.712 9.4782 8.032 9.8622C8.36267 10.2462 8.528 10.7529 8.528 11.3822C8.528 12.1609 8.24533 12.8115 7.68 13.3342C7.11467 13.8569 6.26133 14.1715 5.12 14.2782V15.8782H4.048V14.3102ZM5.12 12.4222C5.48267 12.3582 5.74933 12.2515 5.92 12.1022C6.09067 11.9422 6.176 11.7395 6.176 11.4942C6.176 11.3449 6.13333 11.2169 6.048 11.1102C5.97333 10.9929 5.856 10.8862 5.696 10.7902C5.54667 10.6835 5.35467 10.5769 5.12 10.4702V12.4222ZM4.048 5.94219C3.83467 5.9742 3.65333 6.02753 3.504 6.10219C3.35467 6.16619 3.23733 6.25686 3.152 6.3742C3.07733 6.48086 3.04 6.60886 3.04 6.75819C3.04 6.90753 3.072 7.04086 3.136 7.1582C3.21067 7.26486 3.32267 7.37153 3.472 7.4782C3.62133 7.57419 3.81333 7.67553 4.048 7.7822V5.94219Z" fill="#28A745"/>
</svg>

        );
      case 'message':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-primary-50 p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          {/* Back Button */}
          <div className="mb-3 sm:mb-4">
            <button
              onClick={() => navigate('/contractor/settings')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 group"
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:scale-105">
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-medium font-poppins hidden sm:block">Back to Settings</span>
            </button>
          </div>
          
          
          {/* Title */}
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">
            {/* Header with Mark as Read Button */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h1 className="text-lg sm:text-xl lg:text-[1.25rem] font-poppins font-semibold text-gray-900">
                  Notifications
                </h1>
              </div>
              <button className="bg-primary hover:bg-blue-700 text-white font-poppins px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium transition-colors w-full sm:w-auto">
                Marked As Read
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1 sm:gap-2 mb-6 bg-[#F9FAFB] w-full sm:w-auto rounded-3xl py-2 sm:py-3 px-3 sm:px-6">
              <button
                onClick={() => setActiveTab('All')}
                className={`px-3 sm:px-4 py-2 sm:py-4 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === 'All'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('Jobs')}
                className={`px-3 sm:px-4 py-2 sm:py-4 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === 'Jobs'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="hidden sm:inline">Jobs</span>
                <span className="sm:hidden">jobs</span>
              </button>
              <button
                onClick={() => setActiveTab('Bids')}
                className={`px-3 sm:px-4 py-2 sm:py-4 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === 'Bids'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Bids
              </button>
              <button
                onClick={() => setActiveTab('Messages')}
                className={`px-3 sm:px-4 py-2 sm:py-4 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === 'Messages'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="hidden sm:inline">Messages</span>
                <span className="sm:hidden">Messages</span>
              </button>
            </div>

          {/* Notifications List */}
          <div className="space-y-0 bg-[#F9FAFB] rounded-2xl p-3 sm:p-4 lg:p-6">
            {getCurrentNotifications().map((notification, index) => (
              <div key={notification.id}>
                <div className="flex items-start gap-3 sm:gap-4 py-3 sm:py-4">
                  {/* Icon */}
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 ${notification.iconColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <div className={notification.iconTextColor}>
                      {getIcon(notification.icon)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-[1.25rem] font-medium font-poppins text-gray-900 mb-1 sm:mb-2">
                      {notification.title}
                    </h3>
                    <p className="text-sm sm:text-base font-poppins text-gray-600 mb-2 sm:mb-3">
                      {notification.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${notification.tagColor} ${notification.tagTextColor}`}>
                        {notification.type}
                      </span>
                      <span className="text-xs sm:text-sm text-gray-500 font-poppins text-right mr-0 pr-0">
                        {notification.time}
                      </span>
                    </div>
                  </div>

                  {/* Right Side - Arrow and Indicator */}
                  {/* <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-600 rounded-full"></div>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div> */}
                </div>
                {index < getCurrentNotifications().length - 1 && (
                  <div className="border-t border-gray-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
