import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./global/AppLayout";
import Login from "./pages/Login";
import UnauthorizedPage from "./pages/Unauthor";
import AuthGuard from "./components/AuthGuard";
import AuthRedirect from "./utils/AuthRedirect";

// Dashboard imports
import AdminDashboard from "./pages/adminRole/dashboard";
import UserDashboard from "./pages/userRole/dashboard";
import ContractorDashboard from "./pages/contractorRole/dashboard";

import RatingReviewsPage from "./pages/adminRole/Ratings&Reviews";
import WorkOrderProgress from "./pages/adminRole/WorkOrders";
import WorkOrderProgressDetails from "./pages/adminRole/WorkOrders/detail/Main";

// Contractor Role imports
import BrowseJobs from "./pages/contractorRole/browse-jobs";
import BiddingAcceptance from "./pages/contractorRole/bidding-acceptance";
import Messages from "./pages/contractorRole/messages";
import ServiceCatalog from "./pages/contractorRole/service-catalog";
import ScheduleAvailability from "./pages/contractorRole/schedule-availability";
import Settings from "./pages/contractorRole/settings";
import Earnings from "./pages/contractorRole/earnings";

// Settings Detail Pages
import ContractorProfile from "./pages/contractorRole/settings/features/detail/ContratorProfile";
import ContractorSettings from "./pages/contractorRole/settings/features/detail/ContractorSettings";
import CancellationPolicy from "./pages/contractorRole/settings/features/detail/CancellationPolicy";
import ServiceArea from "./pages/contractorRole/settings/features/detail/ServiceArea";
import Notifications from "./pages/contractorRole/settings/features/detail/Notifications";
import LiveAvailability from "./pages/contractorRole/settings/features/detail/LiveAvailability";
import UserManagementPage from "./pages/adminRole/UserManagement";
import BidManagement from "./pages/adminRole/BidManagement";
import JobManagementPage from "./pages/adminRole/JobManagement";
import PaymentTransfer from "./pages/adminRole/PaymentTransfer";
import BankTransfer from "./pages/adminRole/PaymentTransfer/features/BankTransfer";
import FlaggedUsers from "./pages/adminRole/ReportsValidation/features/FlaggedUsers/features";

// User Role imports
import RoomScanner from "./pages/userRole/dashboard/details/RoomScanner ";
import AnalyzingFile from "./pages/userRole/dashboard/details/AnalyzingFile";
import ImagedDetails from "./pages/userRole/dashboard/details/ImagesDetail";
import PostNewJob from "./pages/userRole/postNewJob";
import MyJobs from "./pages/userRole/myJobs";
import ViewBids from "./pages/userRole/myJobs/details/ViewBids";
import TrackProject from "./pages/userRole/myJobs/projectTracking/TrackProject";
import ConfirmSelection from "./pages/userRole/myJobs/details/BidSummary";
import Scanner from "./pages/userRole/Scanner";
import UserMessages from "./pages/userRole/messages";
import MyContractors from "./pages/userRole/myContractor";
import UserSchedule from "./pages/userRole/userSchedule";
import ChangeOrders from "./pages/userRole/changeOrder";
import Payments from "./pages/userRole/payments";
import Reviews from "./pages/userRole/reviews";
import FindAPro from "./pages/userRole/FindAPro";
import Verification from "./pages/userRole/Verification";
import UserSettingsPage from "./pages/userRole/userSettings";
import FlaggedJobs from "./pages/adminRole/ReportsValidation/features/FlaggedJobs/features";
import FlaggedMessages from "./pages/adminRole/ReportsValidation/features/FlaggedMessages/features";
import FindAContractor from "./pages/userRole/findacontractor";

const AppRouter = () => {
  return (
    <Routes>
      {/* Root Route - Handle authentication redirects */}
      <Route path="/" element={<AuthRedirect />} />

      {/* Authentication Routes - No Layout (Full Page) */}
      <Route path="/login" element={<Login />} />

      {/* Unauthorized Page */}
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Admin Dashboard Routes - Using AppLayout */}
      <Route
        path="/admin"
        element={
          <AuthGuard>
            <AppLayout />
          </AuthGuard>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<UserManagementPage />} />
        <Route path="bids" element={<BidManagement />} />{" "}
        <Route path="jobs" element={<JobManagementPage />} />
        <Route path="ratings" element={<RatingReviewsPage />} />
        <Route path="work-orders" element={<WorkOrderProgress />} />
        <Route
          path="work-orders/details"
          element={<WorkOrderProgressDetails />}
        />
        <Route
          path="payments"
          element={<Navigate to="/admin/payments/stripe" replace />}
        />
        <Route path="payments/stripe" element={<PaymentTransfer />} />
        <Route path="payments/bank-transfer" element={<BankTransfer />} />
        <Route
          path="reports"
          element={<Navigate to="/admin/reports/flagged-users" replace />}
        />
        <Route path="reports/flagged-users" element={<FlaggedUsers />} />
        <Route path="reports/flagged-jobs" element={<FlaggedJobs />} />
        <Route path="reports/flagged-messages" element={<FlaggedMessages />} />
      </Route>

      {/* User Dashboard Routes - Using AppLayout */}
      <Route
        path="/user"
        element={
          <AuthGuard>
            <AppLayout />
          </AuthGuard>
        }
      >
        <Route index element={<UserDashboard />} />
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="dashboard/room-scanner" element={<RoomScanner />} />
        <Route path="dashboard/analyzing" element={<AnalyzingFile />} />
        <Route path="dashboard/another-room" element={<ImagedDetails />} />
        <Route path="new-job" element={<PostNewJob />} />
        <Route path="my-jobs" element={<MyJobs />} />
        <Route path="my-jobs/view-bids" element={<ViewBids />} />
        <Route
          path="my-jobs/confirm-selection"
          element={<ConfirmSelection />}
        />
        <Route path="my-jobs/track-project" element={<TrackProject />} />

        <Route path="scanner" element={<Scanner />} />
        <Route path="message" element={<UserMessages />} />
        <Route path="my-contractors" element={<MyContractors />} />
        <Route path="schedule" element={<UserSchedule />} />
        <Route path="change-orders" element={<ChangeOrders />} />
        <Route path="payments" element={<Payments />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="find-pro" element={<FindAPro />} />
        <Route path="verfification" element={<Verification />} />
        <Route path="setting" element={<UserSettingsPage />} />
        <Route path="find-a-contractor" element={<FindAContractor />} />
      </Route>

      {/* Contractor Dashboard Routes - Using AppLayout */}
      <Route
        path="/contractor"
        element={
          <AuthGuard>
            <AppLayout />
          </AuthGuard>
        }
      >
        <Route index element={<ContractorDashboard />} />
        <Route path="dashboard" element={<ContractorDashboard />} />
        <Route path="browse-jobs" element={<BrowseJobs />} />
        <Route path="bidding-acceptance" element={<BiddingAcceptance />} />
        <Route path="messages" element={<Messages />} />
        <Route path="service-catalog" element={<ServiceCatalog />} />
        <Route
          path="schedule-availability"
          element={<ScheduleAvailability />}
        />
        <Route path="settings" element={<Settings />} />
        <Route
          path="settings/contractor-profile"
          element={<ContractorProfile />}
        />
        <Route
          path="settings/contractor-settings"
          element={<ContractorSettings />}
        />
        <Route
          path="settings/cancellation-policy"
          element={<CancellationPolicy />}
        />
        <Route path="settings/service-area" element={<ServiceArea />} />
        <Route path="settings/notifications" element={<Notifications />} />
        <Route
          path="settings/live-availability"
          element={<LiveAvailability />}
        />
        <Route path="earnings" element={<Earnings />} />
      </Route>

      {/* Catch all route for 404 */}
      <Route
        path="*"
        element={
          <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="text-center text-gray-800">
              <h1 className="text-4xl font-poppins font-bold mb-4">404</h1>
              <p className="text-xl font-poppins">Page not found</p>
            </div>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRouter;
