import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function AppLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const location = useLocation();
  const { pathname } = location;

  // Get page title and subtitle based on current route
  const getPageInfo = (pathname) => {
    const routeMap = {
      // ----------------- ADMIN -----------------
      "/admin/dashboard": {
        title: "Admin Panel",
        subtitle: "Management Panel",
      },
      "/admin/users": {
        title: "User Management",
        subtitle: "Management Panel",
      },
      "/admin/jobs": { title: "Job Management", subtitle: "Management Panel" },
      "/admin/bids": { title: "Bid Management", subtitle: "Management Panel" },
      "/admin/analytics": {
        title: "Analytics",
        subtitle: "Reports & Insights",
      },
      "/admin/work-orders": {
        title: "Work Orders",
        subtitle: "Management Panel",
      },
      "/admin/settings": { title: "Settings", subtitle: "Configuration" },
      "/admin/profile": { title: "Profile", subtitle: "User Profile" },
      "/admin/ratings": {
        title: "Ratings & Reviews",
        subtitle: "Management Panel",
      },

      // ----------------- USER -----------------
      "/user/dashboard": {
        title: "User Panel",
        subtitle: "Management Panel",
      },
      "/user/dashboard/room-scanner": {
        title: "User Panel",
        subtitle: "Management Panel",
      },
      "/user/my-jobs": {
        title: "My Jobs",
        subtitle: "Management Panel",
      },
      "/user/my-jobs/view-bids": {
        title: "Bids",
        subtitle: "Management Panel",
      },
      "/user/my-jobs/track-project": {
        title: "My Jobs",
        subtitle: "Management Panel",
      },
      "/user/scanner": {
        title: "Scanner",
        subtitle: "Scan Documents or Items",
      },
      "/user/new-job": {
        title: "Post New Job",
        subtitle: "Management Panel ",
      },
      "/user/message": { title: "Messages", subtitle: "Managment Panel" },
      "/user/my-contractors": {
        title: "My Contractors",
        subtitle: "Managment Panel",
      },
      "/user/schedule": { title: "Schedule", subtitle: "Manage Appointments" },
      "/user/change-orders": {
        title: "Change Orders",
        subtitle: "Managment Panel",
      },
      "/user/payments": {
        title: "Payments & Invoices",
        subtitle: "Managment Panel",
      },
      "/user/reviews": { title: "Reviews", subtitle: "Feedback & Ratings" },
      "/user/find-pro": { title: "Find A Pro", subtitle: "Hire Professionals" },
      "/user/verfification": {
        title: "Verification",
        subtitle: "Identity Verification",
      },
      "/user/setting": { title: "Settings", subtitle: "User Preferences" },

      // ----------------- CONTRACTOR -----------------
      "/contractor/dashboard": {
        title: "Contractor Dashboard",
        subtitle: "Overview & Insights",
      },
      "/contractor/estimates": {
        title: "Estimates",
        subtitle: "Project Cost Estimates",
      },
      "/contractor/my-jobs": { title: "My Jobs", subtitle: "Manage Your Jobs" },
      "/contractor/service-catalog": {
        title: "Service Catalog",
        subtitle: "Manage Your Services",
      },
      "/contractor/schedule": {
        title: "Schedule",
        subtitle: "Upcoming Jobs & Tasks",
      },
      "/contractor/status": { title: "Status", subtitle: "Track Job Status" },
      "/contractor/earnings": {
        title: "Earnings",
        subtitle: "Your Payments & Reports",
      },
      "/contractor/profile": {
        title: "Profile",
        subtitle: "Manage Contractor Profile",
      },
      "/contractor/setting": {
        title: "Settings",
        subtitle: "Account Settings",
      },
      "/contractor/job-detail": {
        title: "Job Details",
        subtitle: "Detailed Job Information",
      },
    };

    return (
      routeMap[pathname] || { title: "Dashboard", subtitle: "Management Panel" }
    );
  };

  const { title, subtitle } = getPageInfo(pathname);

  const toggleSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handlePageChange = () => {
    setIsMobileSidebarOpen(false); // Close sidebar on mobile when selecting a page
  };

  // Close sidebar when route changes
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [location.pathname]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobileSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileSidebarOpen]);

  return (
    <div className="flex h-screen w-full max-w-[100vw]">
      {/* Sidebar */}
      <div className="fixed h-screen z-50">
        <Sidebar
          setActivePage={handlePageChange}
          isMobileSidebarOpen={isMobileSidebarOpen}
          toggleSidebar={toggleSidebar}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 w-full">
        {/* Header */}
        <div className="fixed top-0 right-0 w-full z-40">
          <Header
            toggleSidebar={toggleSidebar}
            title={title}
            subtitle={subtitle}
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 scrollbar-custom text-text-black md:pl-[18.5625rem] pt-[6rem]">
          <div className="h-full bg-primary-50">
            <Outlet key={location.pathname} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
