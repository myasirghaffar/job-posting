import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

const AuthGuard = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Add error handling for Redux store access
  let isAuthenticated = false;
  let user = null;
  
  try {
    isAuthenticated = useSelector((state) => state?.auth?.isAuthenticated) || false;
    user = useSelector((state) => state?.auth?.user) || null;
  } catch (error) {
    console.error('Error accessing Redux store in AuthGuard:', error);
    // Redirect to login if there's an error accessing the store
    navigate("/login", { replace: true });
    return null;
  }

  useEffect(() => {
    // Mark as initialized after first render
    setIsInitialized(true);
    
    // If user is not authenticated, redirect to login
    if (!isAuthenticated || !user) {
      // Show error toast
      toast.error("Você precisa fazer login para acessar esta página.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Redirect to login page
      navigate("/login", {
        replace: true,
        state: { from: location.pathname }, // Save the attempted location
      });
      return;
    }

    // Check if user is trying to access a route that matches their role
    const currentPath = location.pathname;
    const userRole = user.role;

    // Map roles to their expected route prefixes
    const roleRouteMap = {
      admin: "/admin",
      professor: "/professor",
      secretary: "/secretary",
      pedagogical: "/pedagogical",
      finance: "/finance",
      students: "/students",
      pais: "/pais",
      registration: "/registration",
      charge: "/charge",
    };

    const expectedRoutePrefix = roleRouteMap[userRole];

    // If user is trying to access a route that doesn't match their role
    if (expectedRoutePrefix && !currentPath.startsWith(expectedRoutePrefix)) {
      // Show warning toast
      toast.warning("Você não tem permissão para acessar esta página.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Redirect to their appropriate dashboard
      navigate(`${expectedRoutePrefix}/dashboard`, { replace: true });
      return;
    }
  }, [isAuthenticated, user, navigate, location]);

  // Show loading state during initialization
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, don't render children
  if (!isAuthenticated || !user) {
    return null;
  }

  // If authenticated and authorized, render children
  return children;
};

export default AuthGuard;
