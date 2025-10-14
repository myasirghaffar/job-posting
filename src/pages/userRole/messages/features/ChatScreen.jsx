import React, { useState, useEffect } from "react";
import { CiChat1 } from "react-icons/ci";
import { Copy } from "lucide-react";
import { SlDislike, SlLike } from "react-icons/sl";
import { CopyIcon } from "../../../../assets/icons/icons";

const ChatScreen = () => {
  const [selectedContact, setSelectedContact] = useState("John Smith");
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const contacts = [
    {
      id: 1,
      name: "Athalia Putri",
      status: "Last seen yesterday",
      isOnline: false,
      avatar: "AP",
      avatarColor: "bg-blue-500",
    },
    {
      id: 2,
      name: "Erlan Sadewa",
      status: "Online",
      isOnline: true,
      avatar: "ES",
      avatarColor: "bg-green-500",
    },
    {
      id: 3,
      name: "Midala Huera",
      status: "Last seen 3 hours ago",
      isOnline: false,
      avatar: "MH",
      avatarColor: "bg-purple-500",
    },
    {
      id: 4,
      name: "Nafisa Gitari",
      status: "Online",
      isOnline: true,
      avatar: "NG",
      avatarColor: "bg-pink-500",
    },
    {
      id: 5,
      name: "Raki Devon",
      status: "Online",
      isOnline: true,
      avatar: "RD",
      avatarColor: "bg-blue-600",
    },
    {
      id: 6,
      name: "Salsabila Akira",
      status: "Last seen 30 minutes ago",
      isOnline: false,
      avatar: "SA",
      avatarColor: "bg-indigo-500",
    },
    {
      id: 7,
      name: "John Smith",
      status: "Online",
      isOnline: true,
      avatar: "JS",
      avatarColor: "bg-gray-500",
    },
    {
      id: 8,
      name: "You",
      status: "Online",
      isOnline: true,
      avatar: "U",
      avatarColor: "bg-gray-500",
    },
    {
      id: 9,
      name: "You",
      status: "Online",
      isOnline: true,
      avatar: "U",
      avatarColor: "bg-gray-500",
    },
    {
      id: 10,
      name: "You",
      status: "Online",
      isOnline: true,
      avatar: "U",
      avatarColor: "bg-gray-500",
    },
  ];

  const messages = [
    {
      id: 1,
      sender: "John Smith",
      text: "Hey, I just created a new job posting for the UI/UX Designer role. It includes all the responsibilities and required skills.",
      timestamp: "10:50",
      isOwn: false,
    },
    {
      id: 2,
      sender: "You",
      text: "Yes, I reviewed it. The role description is clear, and the requirements are well-structured. Maybe highlight the remote work option more prominently.",
      timestamp: "10:52",
      isOwn: true,
    },
    {
      id: 3,
      sender: "John Smith",
      text: "Can you check if the benefits section looks balanced, or should we add more details about career growth opportunities?",
      timestamp: "10:53",
      isOwn: false,
    },
    {
      id: 4,
      sender: "You",
      text: "Yes, I reviewed it. The role description is clear, and the requirements are well-structured. Maybe highlight the remote work option more prominently.",
      timestamp: "10:52",
      isOwn: true,
    },
    {
      id: 5,
      sender: "John Smith",
      text: "That sounds great! I'll update the job posting with those changes. Also, should we mention the flexible working hours?",
      timestamp: "10:55",
      isOwn: false,
    },
    {
      id: 6,
      sender: "You",
      text: "Absolutely! Flexible working hours are a major selling point for many candidates. Let's add that to the benefits section.",
      timestamp: "10:56",
      isOwn: true,
    },
    {
      id: 7,
      sender: "John Smith",
      text: "Perfect! I'll also add information about our company culture and team events. This should make the posting more attractive.",
      timestamp: "10:58",
      isOwn: false,
    },
    {
      id: 8,
      sender: "You",
      text: "Great idea! Company culture is really important for attracting the right talent. Let me know when you've updated it.",
      timestamp: "10:59",
      isOwn: true,
    },
    {
      id: 9,
      sender: "John Smith",
      text: "Will do! I should have the updated version ready by tomorrow morning. Thanks for the feedback!",
      timestamp: "11:00",
      isOwn: false,
    },
    {
      id: 10,
      sender: "You",
      text: "Perfect! Looking forward to seeing the final version. Let me know if you need any other input.",
      timestamp: "11:01",
      isOwn: true,
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message logic here
      setMessage("");
    }
  };

  // Handle window resize to close sidebar on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-[calc(100vh-120px)] bg-gray-50 rounded-2xl overflow-hidden relative max-h-[calc(100vh-120px)]">
      {/* Left Sidebar - Contacts */}
      <div
        className={`w-80 bg-white border-r border-gray-200 flex flex-col rounded-l-xl transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } xl:translate-x-0 xl:static xl:block fixed inset-y-0 left-0 z-50 xl:z-0`}
      >
        {/* Header */}
        <div className="p-4">
          <div className="flex items-center gap-2">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.5 15.9083V3.16667C1.5 2.72464 1.67559 2.30072 1.98816 1.98816C2.30072 1.67559 2.72464 1.5 3.16667 1.5H14.8333C15.2754 1.5 15.6993 1.67559 16.0118 1.98816C16.3244 2.30072 16.5 2.72464 16.5 3.16667V11.5C16.5 11.942 16.3244 12.366 16.0118 12.6785C15.6993 12.9911 15.2754 13.1667 14.8333 13.1667H5.63417C5.38436 13.1667 5.13776 13.2229 4.91259 13.3311C4.68743 13.4392 4.48946 13.5967 4.33333 13.7917L2.39083 16.22C2.32619 16.301 2.23797 16.3599 2.13837 16.3886C2.03877 16.4173 1.93272 16.4143 1.83488 16.3801C1.73705 16.3459 1.65227 16.2821 1.59228 16.1976C1.53228 16.1131 1.50004 16.012 1.5 15.9083Z"
                stroke="#1D4ED8"
                stroke-width="1.5"
              />
            </svg>
            <h2 className="text-lg font-semibold text-gray-800">Chat</h2>
          </div>
        </div>

        {/* Search Bar */}
        <div className="p-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-4 w-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl bg-[#F9FAFB] placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Contact List */}
        <div className="flex-1 overflow-y-auto scrollbar-hide min-h-0">
          <div className="space-y-0">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => {
                  setSelectedContact(contact.name);
                  // Close sidebar on mobile after selecting a contact
                  if (window.innerWidth < 1280) {
                    setIsSidebarOpen(false);
                  }
                }}
                className={`px-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedContact === contact.name
                    ? "bg-blue-50 border-l-4 border-l-blue-500"
                    : ""
                }`}
              >
                <div className="flex items-center gap-3 py-4 border-b border-gray-200">
                  <div className="relative">
                    <div
                      className={`w-10 h-10 ${contact.avatarColor} rounded-xl flex items-center justify-center text-white font-medium text-sm`}
                    >
                      {contact.avatar}
                    </div>
                    {contact.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-secondary-500 truncate">
                      {contact.name}
                    </p>
                    <p className="text-xs text-[#ADB5BD] truncate">
                      {contact.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="xl:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Right Panel - Chat */}
      <div className="flex-1 flex flex-col bg-white rounded-r-xl xl:rounded-r-xl rounded-l-xl xl:rounded-l-none relative z-10 h-[calc(100vh-120px)]">
        {/* Chat Header */}
        <div className="flex-shrink-0 bg-white pl-4 rounded-t-r-xl xl:rounded-t-r-xl rounded-t-l-xl xl:rounded-t-l-none">
          <div className="flex items-center gap-3 py-4 border-b border-gray-200">
            {/* Back button for mobile */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="xl:hidden p-1 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <div className="relative">
              <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                JS
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                John Smith
              </h3>
              <p className="text-xs text-green-500">Online</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide min-h-0 flex flex-col">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.isOwn ? "justify-end" : "justify-start"
                }`}
              >
                {!msg.isOwn && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white font-medium text-xs">
                      JS
                    </div>
                  </div>
                )}

                <div
                  className={`flex flex-col ${
                    msg.isOwn ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      msg.isOwn
                        ? "bg-blue-500 text-white rounded-br-md"
                        : "bg-gray-100 text-gray-800 rounded-bl-md"
                    }`}
                  >
                    <p className="text-xs leading-relaxed ">{msg.text}</p>
                  </div>

                  {/* Timestamp and Action Icons */}
                  <div
                    className={`flex items-center gap-3 mt-2 ${
                      msg.isOwn ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <span className="text-xs text-gray-500">
                      {msg.timestamp}
                    </span>

                    {!msg.isOwn && (
                      <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1 text-xs text-[#2A2A2A99] hover:text-[#2A2A2A]/80 transition-colors">
                          <CopyIcon />
                          Copy
                        </button>
                        <button className="text-[#2A2A2A99] hover:text-[#2A2A2A]/80 transition-colors">
                          <SlLike className="w-4 h-4" />
                        </button>
                        <button className="text-[#2A2A2A99] hover:text-[#2A2A2A]/80 transition-colors">
                          <SlDislike className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {msg.isOwn && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white font-medium text-xs">
                      U
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="flex-shrink-0 pl-4 bg-white rounded-b-r-xl xl:rounded-b-r-xl rounded-b-l-xl xl:rounded-b-l-none">
          <div className="flex items-center py-4 pr-4 border-t border-gray-200">
            <button className="p-2 text-[#2A2A2A] hover:text-[#2A2A2A99] transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            </button>
            <button className="p-2 text-[#2A2A2A] hover:text-[#2A2A2A99] transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type your message here..."
                className="w-full px-4 py-3 pr-12 bg-[#F3F5F6] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder:text-[#050F2466]"
              />
              <button
                onClick={handleSendMessage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-[#1D4ED8] hover:text-[#1D4ED8]/80 rounded-full transition-colors"
              >
                <svg
                  width="19"
                  height="22"
                  viewBox="0 0 19 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.72168 1.17578C0.721437 1.14264 0.728927 1.1134 0.739258 1.0918C0.740915 1.08833 0.74351 1.08579 0.745117 1.08301L17.8818 11.7305L17.8867 11.7334C17.8851 11.7324 17.895 11.7386 17.9062 11.7607C17.9176 11.7831 17.9255 11.8147 17.9248 11.8506C17.924 11.8864 17.9147 11.9164 17.9033 11.9365C17.8953 11.9508 17.8885 11.9566 17.8867 11.958L17.8828 11.96L0.746094 21.3535C0.744091 21.3501 0.740355 21.3472 0.738281 21.3428C0.733339 21.3322 0.729534 21.3194 0.726562 21.3057L0.72168 21.2598V13.8574C0.721617 13.8076 0.738117 13.7705 0.751953 13.7529C0.753487 13.751 0.754703 13.7493 0.755859 13.748L14.4512 12.415L14.4775 11.3555L0.756836 9.34863C0.755373 9.34712 0.753051 9.34551 0.750977 9.34277C0.737046 9.32426 0.72138 9.28681 0.72168 9.23828V1.17578Z"
                    fill="currentColor"
                    stroke="currentColor"
                    stroke-width="1.06833"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;
