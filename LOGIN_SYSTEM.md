# Login System Documentation

## Overview

The login system has been implemented with 3 dummy user accounts for the Job Posting Application that automatically redirect users to their respective dashboards based on their role.

## Dummy User Accounts

| Email                  | Password      | Role       | Dashboard Route       | Description                                           |
| ---------------------- | ------------- | ---------- | --------------------- | ----------------------------------------------------- |
| admin@example.com      | admin123      | admin      | /admin/dashboard      | Admin user with full system access                    |
| user@example.com       | user123       | user       | /user/dashboard       | Regular user who can post jobs and manage contractors |
| contractor@example.com | contractor123 | contractor | /contractor/dashboard | Contractor who can browse jobs and bid on projects    |

## How It Works

1. **Authentication**: When a user enters their email and password, the system checks against the dummy user data in `src/data/dummyUsers.js`

2. **Role Detection**: The system automatically determines the user's role based on their email address

3. **Redirection**: Upon successful authentication, users are redirected to their respective dashboard routes:

   - **Admin**: Full access to user management, job management, bid management, work orders, payments, and reports
   - **User**: Can post new jobs, manage their jobs, communicate with contractors, schedule work, and make payments
   - **Contractor**: Can browse available jobs, submit bids, manage their schedule, and track earnings

4. **Notifications**:

   - Success: Shows a welcome message with the user's name
   - Error: Shows an error message for invalid credentials

5. **State Management**: User data is stored in Redux store for use throughout the application

## Files Modified

- `src/pages/Login.jsx` - Updated with authentication logic and toast notifications
- `src/data/dummyUsers.js` - Created with dummy user data and authentication function
- `src/components/AuthGuard.jsx` - Created authentication guard component
- `src/utils/AuthRedirect.jsx` - Handles automatic redirection based on user role
- `src/router.jsx` - Updated to protect all dashboard routes with AuthGuard
- `src/global/AppLayout/Sidebar.jsx` - Role-based sidebar navigation

## Features

- ✅ **Email-based role detection** - Automatic role assignment based on email
- ✅ **Toast notifications** - Success/error feedback for authentication
- ✅ **Automatic redirection** - Users redirected to appropriate dashboard based on role
- ✅ **Redux state management** - User data stored globally for app-wide access
- ✅ **Form validation** - Email and password validation with error messages
- ✅ **Authentication Guard Protection** - All dashboard routes are protected
- ✅ **Role-based Access Control** - Users can only access their assigned dashboard
- ✅ **Automatic Logout** - Unauthenticated users are redirected to login
- ✅ **Login Page Protection** - Authenticated users are redirected away from login page
- ✅ **Role-based Sidebar** - Dynamic sidebar navigation based on user role
- ✅ **Responsive Design** - Mobile-friendly login interface

## Testing

To test the login system:

1. Navigate to the login page
2. Use any of the dummy email/password combinations listed above
3. Verify that you are redirected to the correct dashboard
4. Test with invalid credentials to see error notifications
5. Check that the sidebar shows the correct menu items for each role

### Authentication Protection Testing

1. **Test Unauthenticated Access**:

   - Try to access any dashboard URL directly (e.g., `/admin/dashboard`) without logging in
   - You should be redirected to the login page with an error toast

2. **Test Role-based Access**:

   - Login as `admin@example.com`
   - Try to access `/user/dashboard` directly
   - You should be redirected to `/admin/dashboard` with a warning toast

3. **Test Login Page Protection**:

   - Login with any valid account
   - Try to access `/login` again
   - You should be redirected to your appropriate dashboard

4. **Test Logout**:
   - Click the logout button in the sidebar
   - You should be redirected to the login page
   - Try to access any dashboard URL - you should be redirected back to login

## Role-Specific Features

### Admin Role (`admin@example.com`)

- **Dashboard**: Overview of system statistics and recent activity
- **User Management**: Manage all users in the system
- **Job Management**: Oversee all posted jobs and their status
- **Bid Management**: Review and manage contractor bids
- **Work Orders**: Track job progress and work orders
- **Payments**: Manage Stripe transactions and bank transfers
- **Reports**: View flagged users, jobs, and messages

### User Role (`user@example.com`)

- **Dashboard**: Personal dashboard with job statistics
- **Post New Job**: Create and publish new job postings
- **My Jobs**: Manage posted jobs and view bids
- **Messages**: Communicate with contractors
- **My Contractors**: View and manage hired contractors
- **Schedule**: Manage work schedules and appointments
- **Change Orders**: Handle project modifications
- **Payments**: Process payments to contractors
- **Reviews**: Rate and review contractor performance
- **Settings**: Manage account settings and preferences

### Contractor Role (`contractor@example.com`)

- **Dashboard**: Personal dashboard with earnings and job statistics
- **Browse Jobs**: View and search available job postings
- **Bidding & Acceptance**: Submit bids and manage job acceptances
- **Messages**: Communicate with clients
- **Service Catalog**: Manage offered services and pricing
- **Scheduling & Availability**: Set work availability and schedule
- **Settings**: Manage profile and account settings
- **Earning Dashboard**: Track earnings and payment history
