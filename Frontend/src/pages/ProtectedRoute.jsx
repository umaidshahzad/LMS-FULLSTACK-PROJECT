import { Navigate } from "react-router";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../api/axiosApi";

export const ProtectedRoute = ({ children, allowedRoles }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState(null);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await getCurrentUser();
                if (res.data?.currentUser) {
                    setIsAuthenticated(true);
                    setUserRole(res.data.currentUser.role);
                } else {
                    setIsAuthenticated(false);
                    setUserRole(null);
                }
            } catch (error) {
                setIsAuthenticated(false);
                setUserRole(null);
            } finally {
                setIsLoading(false);
            }
        };
        
        checkAuth();
    }, []);

    if (isLoading) {
        return <div>Loading...</div>; 
    }
    if (!isAuthenticated) {
        return <Navigate to="/sign-in" replace />;
    }
    if (allowedRoles && !allowedRoles.includes(userRole)) {
        if (userRole === "Student") return <Navigate to="/studentDashBoard" replace />;
        if (userRole === "Instructor") return <Navigate to="/teacherDashBoard" replace />;
        if (userRole === "Admin") return <Navigate to="/adminDashboard" replace />;
        return <Navigate to="/sign-in" replace />;
    }

    return children;
};