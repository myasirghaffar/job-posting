import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AuthRedirect = () => {
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);
  const user = useSelector((state) => state.auth?.user);

  useEffect(() => {
    if (isAuthenticated && user) {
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
        // Add job posting app specific roles
        "CTS Admin": "/admin",
        "Company Owner": "/admin", // or create /company route
        Driver: "/user",
        Client: "/user",
        Freelancer: "/user",
        Manager: "/admin",
      };

      const userRole = user.role;
      const expectedRoutePrefix = roleRouteMap[userRole];

      if (expectedRoutePrefix) {
        navigate(`${expectedRoutePrefix}/dashboard`, { replace: true });
      } else {
        // Default fallback for unknown roles
        navigate("/admin/dashboard", { replace: true });
      }
    } else {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  return null;
};

export default AuthRedirect;
