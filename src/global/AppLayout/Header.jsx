import { Menu } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../store/slices/authSlice";
import { persistor } from "../../store";
import { useGetDriverAlertReminderQuery } from "../../services/driver/driverApi";
import { SearchIcon } from "../../assets/icons/icons";
// import Perfil from "../../assets/images/Perfil.jpg"; // File doesn't exist

function Header({
  toggleSidebar,
  title = "Admin Panel",
  subtitle = "Management Panel",
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    persistor.purge();
    navigate("/login");
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const toggleMobileSearch = () => {
    setIsMobileSearchOpen(!isMobileSearchOpen);
  };

  const { data: alertsData } = useGetDriverAlertReminderQuery();
  const unreadCount =
    alertsData?.data?.alerts?.filter((alert) => !alert.read)?.length || 0;

  return (
    <header className="bg-primary-50 z-10 text-gray-800 md:ml-[18.5625rem] md:w-[calc(100%-18.5625rem)]">
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-6 min-h-[70px] sm:min-h-[80px]">
        {/* Left Side - Title Section */}
        <div className="flex flex-col">
          <span className="text-xs font-medium text-[#9CA3AF] font-poppins">
            {subtitle}
          </span>
          <h1 className="text-lg sm:text-xl font-semibold text-secondary-500 font-poppins">
            {title}
          </h1>
        </div>

        {/* Right Side - Search, Notification, and Profile */}
        <div
          className="flex items-center gap-2 sm:gap-4 bg-white rounded-full py-2 px-2 sm:px-4"
          style={{ boxShadow: "11.48px 13.93px 32.79px 3.28px #7090B014" }}
        >
          {/* Search - Desktop Full Bar / Mobile Icon Only */}
          <div className="relative">
            {/* Desktop Search Bar */}
            <div className="hidden sm:block">
              <div className="w-80 h-12 bg-primary-50 rounded-full flex items-center px-4">
                <SearchIcon className="w-5 h-5 text-[#2B3674] mr-3" />
                <input
                  type="text"
                  placeholder="Search"
                  className="flex-1 bg-transparent text-gray-700 placeholder-[#8F9BBA] font-poppins outline-none border-none focus:outline-none focus:ring-0 focus:border-none text-xs"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </div>
            </div>

            {/* Mobile Search Icon */}
            <div className="block sm:hidden">
              <button
                onClick={toggleMobileSearch}
                className="w-10 h-10 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors rounded-full"
              >
                <SearchIcon className="w-5 h-5 text-[#2B3674]" />
              </button>
            </div>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <div className="w-10 h-10 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors rounded-full">
              <svg
                width="24"
                height="24"
                viewBox="0 0 14 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.8115 12.9267L11.7541 11.8693V7.77092C11.7541 5.25453 10.4099 3.14797 8.06561 2.5906V2.03322C8.06561 1.35289 7.51643 0.803711 6.8361 0.803711C6.15577 0.803711 5.60659 1.35289 5.60659 2.03322V2.5906C3.25413 3.14797 1.91807 5.24633 1.91807 7.77092V11.8693L0.86069 12.9267C0.344296 13.4431 0.704952 14.3283 1.43446 14.3283H12.2295C12.9672 14.3283 13.3279 13.4431 12.8115 12.9267ZM10.1148 12.689H3.55741V7.77092C3.55741 5.73814 4.79512 4.0824 6.8361 4.0824C8.87708 4.0824 10.1148 5.73814 10.1148 7.77092V12.689ZM6.8361 16.7873C7.73774 16.7873 8.47544 16.0496 8.47544 15.148H5.19676C5.19676 16.0496 5.92626 16.7873 6.8361 16.7873Z"
                  fill="#A3AED0"
                />
              </svg>

              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </div>
          </div>

          {/* User Profile */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full overflow-hidden cursor-pointer hover:opacity-80 transition-opacity bg-primary-50 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleSidebar}
            className="block md:hidden bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg p-2 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Search Bar - Appears when search icon is clicked */}
      {isMobileSearchOpen && (
        <div className="block sm:hidden px-4 pb-4">
          <div className="w-full h-12 bg-primary-50 rounded-full flex items-center px-4 border border-gray-200">
            <SearchIcon className="w-5 h-5 text-[#2B3674] mr-3" />
            <input
              type="text"
              placeholder="Search"
              className="flex-1 bg-transparent text-gray-700 placeholder-[#8F9BBA] font-poppins outline-none border-none focus:outline-none focus:ring-0 focus:border-none text-sm"
              value={searchQuery}
              onChange={handleSearchChange}
              onSubmit={handleSearchSubmit}
              autoFocus
            />
            <button
              onClick={toggleMobileSearch}
              className="text-gray-400 hover:text-gray-600 transition-colors ml-2"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* <hr /> */}
    </header>
  );
}

export default Header;
