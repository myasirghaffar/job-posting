"use client";

import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import { persistor } from "../../store";
import {
  DashboardIcon,
  XIcon,
  StudentIcon,
  BidsIcon,
  OrdersIcon,
  JobsIcon,
  PaymentsIcon,
  RatingsIcon,
  ReportsIcon,
  PaymentIcon,
  FindAProIcon,
  SettingsIcon,
  LockIcon2,
  MyJobIcon,
  BrowseJobs,
  ScannerIcond2,
  MessageIcon2,
  TotalUsers,
  MessagesIcon,
  BiddingAcceptanceIcon,
  serviceCatalogIcon,
  scheduleAvailabilityIcon,
  settingsIcon,
  EarningIcon,
} from "../../assets/icons/icons";

function Sidebar({ isMobileSidebarOpen, toggleSidebar }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState({});
  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMobileSidebarOpen &&
        !event.target.closest(".sidebar-content") &&
        !event.target.closest(".mobile-menu-button")
      ) {
        toggleSidebar();
      }
    };

    if (isMobileSidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      // Prevent scrolling when mobile sidebar is open
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      // Restore scrolling when mobile sidebar is closed
      document.body.style.overflow = "unset";
    };
  }, [isMobileSidebarOpen, toggleSidebar]);

  // React Icons for sidebar navigation

  const getRoleBasedMenuItems = (role) => {
    const menu = {
      admin: {
        main: [
          { path: "/admin/dashboard", name: "Dashboard", icon: DashboardIcon },
          { path: "/admin/users", name: "User Management", icon: StudentIcon },
          { path: "/admin/jobs", name: "Job Management", icon: JobsIcon },
          {
            path: "/admin/bids",
            name: "Bids Management",
            icon: BidsIcon,
          },
          {
            path: "/admin/work-orders",
            name: "Work Orders & Job Progress",
            icon: OrdersIcon,
          },
          {
            path: "/admin/payments/stripe",
            name: "Stripe Transactions",
            icon: PaymentsIcon,
            parent: "Payment & Transfers",
          },
          {
            path: "/admin/payments/bank-transfer",
            name: "Bank Transfer Review",
            icon: PaymentIcon,
            parent: "Payment & Transfers",
          },

          {
            path: "/admin/ratings",
            name: "Ratings & Reviews",
            icon: RatingsIcon,
          },

          // ================================================
          {
            path: "/admin/reports/flagged-users",
            name: "Flagged Users",
            icon: PaymentsIcon,
            parent: "Reports & Validations",
          },
          {
            path: "/admin/reports/flagged-jobs",
            name: "Flagged Jobs",
            icon: PaymentIcon,
            parent: "Reports & Validations",
          },
          {
            path: "/admin/reports/flagged-messages",
            name: "Flagged Messages",
            icon: PaymentIcon,
            parent: "Reports & Validations",
          },
        ],
        bottom: [],
      },
      user: {
        main: [
          { path: "/user/dashboard", name: "Dashboard", icon: DashboardIcon },
          {
            path: "/user/new-job",
            name: "Post New Job",
            icon: ScannerIcond2,
          },
          {
            path: "/user/my-jobs",
            name: "My Jobs",
            icon: MyJobIcon,
          },
          {
            path: "/user/message",
            name: "Message",
            icon: MessageIcon2,
          },
          {
            path: "/user/my-contractors",
            name: "My Contractors",
            icon: TotalUsers,
          },
          {
            path: "/user/schedule",
            name: "Schedule",
            icon: LockIcon2,
          },
          {
            path: "/user/change-orders",
            name: "Change Orders",
            icon: MyJobIcon,
          },
          {
            path: "/user/find-a-contractor",
            name: "Find A Pro",
            icon: FindAProIcon,
          },
          {
            path: "/user/payments",
            name: "Payments",
            icon: MessageIcon2,
          },
          {
            path: "/user/reviews",
            name: "Reviews",
            icon: TotalUsers,
          },
          {
            path: "/user/setting",
            name: "Setting",
            icon: SettingsIcon,
          },
        ],
        bottom: [],
      },
      contractor: {
        main: [
          {
            path: "/contractor/dashboard",
            name: "Dashboard",
            icon: DashboardIcon,
          },
          {
            path: "/contractor/browse-jobs",
            name: "Browse Jobs",
            icon: BrowseJobs,
          },
          {
            path: "/contractor/bidding-acceptance",
            name: "Bidding & Acceptance",
            icon: BiddingAcceptanceIcon,
          },
          {
            path: "/contractor/messages",
            name: "Messages",
            icon: MessagesIcon,
          },
          {
            path: "/contractor/service-catalog",
            name: "Service Catalog",
            icon: serviceCatalogIcon,
          },
          {
            path: "/contractor/schedule-availability",
            name: "Scheduling & Availability",
            icon: scheduleAvailabilityIcon,
          },
          {
            path: "/contractor/settings",
            name: "Settings",
            icon: settingsIcon,
          },
          {
            path: "/contractor/earnings",
            name: "Earning Dashboard",
            icon: EarningIcon,
          },
        ],
        bottom: [],
      },
    };

    return menu[role] || {};
  };
  const currentRole = useSelector((state) => state.auth.user?.role);

  // Extract role from URL path as fallback
  const getRoleFromPath = (pathname) => {
    if (pathname.startsWith("/admin")) return "admin";
    if (pathname.startsWith("/user")) return "user";
    if (pathname.startsWith("/contractor")) return "contractor";
    return null;
  };

  // Use URL-based role detection first, then Redux role as fallback
  const urlBasedRole = getRoleFromPath(location.pathname);
  const detectedRole = urlBasedRole || currentRole;

  // Map role values to menu keys
  const roleName =
    detectedRole === "admin"
      ? "admin"
      : detectedRole === "user"
      ? "user"
      : detectedRole === "contractor"
      ? "contractor"
      : null;

  // Additional fallback for role detection based on URL
  const finalRoleName =
    roleName ||
    (location.pathname.startsWith("/user")
      ? "user"
      : location.pathname.startsWith("/contractor")
      ? "contractor"
      : "admin");

  const menuItems = getRoleBasedMenuItems(finalRoleName);

  // Fallback for testing - if no role is detected, show appropriate menu based on URL
  const finalMenuItems = menuItems?.main
    ? menuItems
    : location.pathname.startsWith("/user")
    ? getRoleBasedMenuItems("user")
    : location.pathname.startsWith("/contractor")
    ? getRoleBasedMenuItems("contractor")
    : getRoleBasedMenuItems("admin");

  // Utility function to render NavLink items
  const handleLogout = () => {
    dispatch(logout());
    persistor.purge();
    navigate("/login");
  };
  const isMobile = window.innerWidth <= 768; // Adjust the breakpoint as needed

  const handleClickMobile = () => {
    if (isMobile) {
      toggleSidebar(); // your custom function
    }
  };

  const toggleMenuExpansion = (parentName) => {
    setExpandedMenus((prev) => {
      // Close all other menus and toggle the current one
      const newState = {};
      Object.keys(prev).forEach((key) => {
        if (key !== parentName) {
          newState[key] = false;
        }
      });
      newState[parentName] = !prev[parentName];
      return newState;
    });
  };
  const renderNavLink = (item, extraClasses = "") => {
    // Check if this item should be active based on current location
    let isActive =
      location.pathname === item.path ||
      location.pathname.startsWith(item.path + "/");

    // Special case: If we're on main payments route and this is Stripe Transactions, make it active
    if (
      location.pathname === "/admin/payments" &&
      item.path === "/admin/payments/stripe"
    ) {
      isActive = true;
    }

    return (
      <div
        onClick={() => {
          handleClickMobile();
          // Navigate to the item path using React Router
          navigate(item.path);
        }}
        className={`
          flex items-center w-full h-[48px] pl-4 pr-4 gap-3 group transition-all duration-200 relative cursor-pointer
          ${
            isActive
              ? "bg-white text-[#2A2A2A]"
              : "text-gray-600 hover:bg-gray-200 hover:text-gray-800"
          }
          ${extraClasses}
        `}
      >
        {/* Active state right indicator bar */}
        {isActive && (
          <div className="absolute right-0 top-0 w-1 h-full bg-primary rounded-t-full rounded-b-full"></div>
        )}

        {/* Show icon for all items */}
        {item.icon && (
          <div
            className={`w-4 h-4 flex items-center justify-center ${
              isActive ? "text-primary" : "text-gray-500"
            }`}
          >
            <item.icon size={14} />
          </div>
        )}
        <span
          className={`text-sm leading-6 font-poppins ${
            isActive ? "font-semibold text-sm" : "font-medium"
          }`}
        >
          {item.name}
        </span>
        {item.badge && (
          <span className="ml-auto bg-white/20 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {item.badge}
          </span>
        )}
      </div>
    );
  };

  const renderSidebarContent = () => {
    // Group menu items by parent for nested structure
    const groupedMenuItems = {};
    const standaloneItems = [];
    const processedParents = new Set();

    finalMenuItems?.main?.forEach((item) => {
      if (item.parent) {
        if (!groupedMenuItems[item.parent]) {
          groupedMenuItems[item.parent] = [];
        }
        groupedMenuItems[item.parent].push(item);
      } else {
        standaloneItems.push(item);
      }
    });

    return (
      <div className="sidebar-content w-[18.5625rem] bg-white flex flex-col h-[100vh] relative">
        <div className="bg-white flex flex-col h-full">
          {/* Mobile close button */}
          <button
            onClick={toggleSidebar}
            className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 md:hidden z-50"
          >
            <XIcon size={20} />
          </button>

          {/* Brand Section */}
          <div className="bg-white flex items-center justify-center py-16 px-6 border-b-2 border-primary-50">
            <h1 className="text-primary text-2xl font-bold font-poppins tracking-wide text-center">
              ECOMM
            </h1>
          </div>

          {/* Navigation Section */}
          <nav className="flex-1 pl-4 pr-1 py-4 overflow-y-auto scrollbar-hide">
            <div className="space-y-2">
              {/* Render items in order, checking for parent groups */}
              {finalMenuItems?.main?.map((item, index) => {
                // If this item has a parent and we haven't processed this parent yet
                if (item.parent && !processedParents.has(item.parent)) {
                  processedParents.add(item.parent);
                  const children = groupedMenuItems[item.parent];
                  const hasActiveChild = children.some((child) => {
                    const isChildActive =
                      location.pathname === child.path ||
                      location.pathname.startsWith(child.path + "/");

                    // Special case: If we're on main payments route and this is Stripe Transactions, make it active
                    const isSpecialCase =
                      location.pathname === "/admin/payments" &&
                      child.path === "/admin/payments/stripe";

                    return isChildActive || isSpecialCase;
                  });
                  const isExpanded = expandedMenus[item.parent];

                  return (
                    <div key={`parent-${item.parent}`} className="space-y-1">
                      {/* Parent header */}
                      <div
                        onClick={() => toggleMenuExpansion(item.parent)}
                        className={`flex items-center w-full h-[48px] pl-4 pr-4 gap-3 group transition-all duration-200 relative rounded-md cursor-pointer ${
                          hasActiveChild
                            ? "bg-white text-[#2A2A2A]"
                            : "text-gray-600 hover:bg-gray-200 hover:text-gray-800"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 flex items-center justify-center ${
                            hasActiveChild ? "text-primary" : "text-gray-500"
                          }`}
                        >
                          <PaymentsIcon size={14} />
                        </div>
                        <span className="text-sm font-medium leading-6 font-poppins">
                          {item.parent}
                        </span>
                        <div className="ml-auto">
                          <svg
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? "rotate-90" : ""
                            } ${
                              hasActiveChild ? "text-primary" : "text-gray-500"
                            }`}
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fillRule="evenodd"
                              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* Children items - only show when expanded */}
                      {isExpanded && (
                        <div className="space-y-1">
                          {children.map((child, childIndex) => (
                            <div
                              key={`child-${item.parent}-${childIndex}`}
                              className="ml-8 pl-2"
                            >
                              {renderNavLink(child)}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                // If this is a standalone item (no parent), render it normally
                if (!item.parent) {
                  return <div key={index}>{renderNavLink(item)}</div>;
                }

                // If this item has a parent but we've already processed the parent, skip it
                return null;
              })}
            </div>

            {/* Bottom Navigation */}
            <div className="space-y-1">
              {finalMenuItems?.bottom?.map((item, index) => (
                <div key={index}>{renderNavLink(item)}</div>
              ))}
            </div>
          </nav>

          {/* User Section */}
          <div className="p-4">
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center justify-center w-full h-[48px] text-white rounded-xl bg-primary hover:bg-primary/90 transition-all duration-200 font-poppins font-semibold text-[13px]"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar - always visible on larger screens */}
      <aside className="hidden md:block mt-0">{renderSidebarContent()}</aside>

      {/* Mobile Sidebar - only visible when toggled */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        {renderSidebarContent()}
      </aside>

      {/* Overlay when mobile sidebar is open */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}

export default Sidebar;
