import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../store/slices/authSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import dashboardLoginPic from "../assets/images/Dasboard_login_pic.png";
import { main_logo, google } from "../assets/logos";
import { authenticateUser } from "../data/dummyUsers";

const Login = () => {
  const [error, setError] = useState(null);
  const { auth } = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (auth.isAuthenticated && auth.user) {
      const userRole = auth.user.role;
      const roleRouteMap = {
        admin: "admin",
        user: "user",
        contractor: "contractor"
      };
      
      const rolePath = roleRouteMap[userRole] || "admin";
      navigate(`/${rolePath}/dashboard`, { replace: true });
    }
  }, [auth.isAuthenticated, auth.user, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    setError(null);
    const { email, password } = data;

    try {
      // Authenticate user with dummy data
      const authenticatedUser = authenticateUser(email, password);

      if (authenticatedUser) {
        // Set user data in Redux store
        dispatch(
          setUser({
            role: authenticatedUser.role,
            email: authenticatedUser.email,
            name: authenticatedUser.name,
          })
        );

        // Show success toast
        toast.success(`Welcome, ${authenticatedUser.name}!`, {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });

        // Navigate to the appropriate dashboard
        navigate(`/${authenticatedUser.route}/dashboard`);
      } else {
        // Show error toast for invalid credentials
        toast.error("Invalid email or password. Please try again.", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }
    } catch (error) {
      // Show error toast for any unexpected errors
      toast.error("An error occurred during login. Please try again.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Left Section - Login Form (responsive width) */}
      <div className="flex-1 lg:flex-[2] flex flex-col px-4 py-6 xs:px-6 xs:py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:px-12 lg:py-12 xl:px-16 xl:py-16">
        {/* Logo and Branding - Top Center */}
        <div className="flex justify-center items-center py-6 xs:py-8 sm:py-10 md:py-12 lg:py-8">
          <div className="flex items-center">
            <span className="font-poppins text-[1.75rem] xs:text-[2rem] sm:text-[2.25rem] md:text-[2.5rem] lg:text-[2.75rem] xl:text-[2.75rem] font-semibold text-blue-600">ECOMM</span>
            <div className="w-px h-8 xs:h-10 sm:h-12 md:h-14 lg:h-16 bg-gray-300 mx-2 xs:mx-3 sm:mx-4 md:mx-5 lg:mx-4"></div>
            <div className="flex flex-col">
              <span className="font-poppins text-[0.75rem] xs:text-[0.875rem] sm:text-[0.875rem] md:text-[0.9375rem] lg:text-[0.9375rem] font-medium text-gray-500">CRM</span>
              <span className="font-poppins text-[0.75rem] xs:text-[0.875rem] sm:text-[0.875rem] md:text-[0.9375rem] lg:text-[0.9375rem] font-medium text-gray-500">Dashboard</span>
            </div>
          </div>
        </div>
        
        {/* Login Form Container */}
        <div className="flex-1 flex flex-col justify-center min-h-0">
          <div className="mx-auto w-full max-w-[320px] xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-lg">

          {/* Login Title */}
          <div className="mb-6 xs:mb-8 sm:mb-10 md:mb-12 lg:mb-8">
            <h2 className="font-poppins text-[1.5rem] xs:text-[1.75rem] sm:text-[2rem] md:text-[2.25rem] lg:text-[1.75rem] font-semibold text-gray-900 text-center">Log In!</h2>
            <p className="text-center text-gray-500 text-sm xs:text-base mt-2">Welcome back! Please sign in to your account</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 xs:space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm xs:text-base sm:text-base md:text-lg font-medium text-gray-700 mb-2 xs:mb-3">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 xs:h-5 xs:w-5 sm:h-5 sm:w-5 md:h-6 md:w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="Email Address"
                  className="block w-full pl-12 xs:pl-14 sm:pl-16 md:pl-18 pr-4 py-4 xs:py-5 sm:py-5 md:py-6 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base sm:text-base md:text-lg font-medium shadow-sm"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm xs:text-base sm:text-base md:text-lg font-medium text-gray-700 mb-2 xs:mb-3">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 xs:h-5 xs:w-5 sm:h-5 sm:w-5 md:h-6 md:w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="Password"
                  className="block w-full pl-12 xs:pl-14 sm:pl-16 md:pl-18 pr-12 xs:pr-14 sm:pr-16 md:pr-18 py-4 xs:py-5 sm:py-5 md:py-6 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base sm:text-base md:text-lg font-medium shadow-sm"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 xs:h-5 xs:w-5 sm:h-5 sm:w-5 md:h-6 md:w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-xl bg-red-50 p-4 xs:p-5 sm:p-5 md:p-6 border border-red-200">
                <div className="text-sm xs:text-base text-red-700">
                  {error}
                </div>
              </div>
            )}

            {/* Login Button */}
            <button
              disabled={auth.loading}
              type="submit"
              className="w-full flex justify-center py-4 xs:py-5 sm:py-5 md:py-6 px-6 border border-transparent rounded-xl shadow-lg text-base xs:text-lg sm:text-lg md:text-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
            >
              {auth.loading ? "Logging in..." : "Login"}
            </button>

            {/* Forgot Password Link */}
            <div className="text-center">
              <a href="#" className="text-sm xs:text-base text-blue-600 hover:text-blue-700 transition-colors duration-200 font-medium">
                Forgot Password?
              </a>
            </div>

            {/* Test User Credentials */}
            <div className="text-center mt-6 xs:mt-8 sm:mt-8 md:mt-10">
              <div className="bg-gray-50 rounded-xl p-4 xs:p-5 sm:p-5 md:p-6 border border-gray-200">
                <div className="text-sm xs:text-base sm:text-base md:text-lg text-gray-600 space-y-2 xs:space-y-2 sm:space-y-3">
                  <div className="text-blue-600 font-semibold">Test Accounts:</div>
                  <div className="break-words text-xs xs:text-sm sm:text-sm md:text-base">admin@example.com / admin123</div>
                  <div className="break-words text-xs xs:text-sm sm:text-sm md:text-base">user@example.com / user123</div>
                  <div className="break-words text-xs xs:text-sm sm:text-sm md:text-base">contractor@example.com / contractor123</div>
                </div>
              </div>
            </div>
          </form>
          </div>
        </div>
      </div>

      {/* Right Section - Dashboard Preview (larger blue area) */}
      <div className="hidden lg:block relative flex-[2]" style={{background: 'radial-gradient(50% 26.53% at 50% 45.24%, #768ED0 0%, #1D4ED8 100%)'}}>
        {/* Marketing Text */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center px-2 lg:px-4">
          <h3 className="font-poppins font-normal text-[18px] lg:text-[22px] xl:text-[26px] leading-[24px] lg:leading-[30px] xl:leading-[36px] tracking-[0.02em] whitespace-nowrap">
            <div>Collaboration with us made</div>
            <div>your Business easy.</div>
          </h3>
        </div>
        
        {/* Dashboard Preview Image - positioned at bottom right */}
        <div className="absolute bottom-0 right-0">
          <img 
            src={dashboardLoginPic} 
            alt="Dashboard Preview" 
            className="w-[440px] lg:w-[550px] xl:w-[605px] 2xl:w-[715px] h-[320px] lg:h-[400px] xl:h-[440px] 2xl:h-[520px] rounded-lg object-cover shadow-2xl"
          />
        </div>
      </div>

      
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}  
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
};

export default Login;
