import { useEffect, useState } from "react";
import { getCurrentUser, LogOut } from "../api/axiosApi";
import "../css/Header.css";
import { useNavigate } from "react-router";

export const Header = () => {
    const navigate = useNavigate();
    const [loggedIn, setLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchCurrentUser = async () => {
        try {
            const res = await getCurrentUser();
            
            if (res.data && res.data.currentUser) {
                setLoggedIn(true);
                setCurrentUser(res.data.currentUser);
            } else {
                setLoggedIn(false);
                setCurrentUser(null);
            }
        } catch (error) {
            console.log("Not logged in or error:", error.message);
            setLoggedIn(false);
            setCurrentUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCurrentUser();
    }, []); 

    const handleLogout = async () => {
        try {
            await LogOut();
            sessionStorage.removeItem("token");
            localStorage.removeItem("token");
            setLoggedIn(false);
            setCurrentUser(null);
            navigate("/sign-in", { replace: true });
            window.location.reload();
        } catch (error) {
            console.error("Logout error:", error);
            sessionStorage.removeItem("token");
            navigate("/sign-in");
            window.location.reload();
        }
    };

    const handleLogin = () => {
        navigate("/sign-in");
    };

    const handleDashboard = () => {
        if (!currentUser) return; 
        const role = currentUser.role;
        console.log("Navigating to dashboard for role:", role);
        if (role === "Student") navigate("/studentDashBoard");
        else if (role === "Instructor") navigate("/teacherDashBoard"); 
        else navigate("/adminDashboard");
    };

    if (loading) {
        return <header className="header">Loading...</header>;
    }

    return (
        <header className="header">
            <div className="header-logo">LMS</div>
            <nav className="header-nav">
                {currentUser ? (
                    // When logged in, show both Dashboard and Logout buttons
                    <>
                        <button 
                            onClick={handleDashboard}
                            className="dashboard-btn"
                            style={{
                                cursor: "pointer",
                                backgroundColor: "#3498db",
                                border: "none",
                                color: "white",
                                padding: "8px 16px",
                                marginRight: "10px",
                                borderRadius: "4px"
                            }}
                        >
                            Dashboard
                        </button>
                        <button 
                            onClick={handleLogout} 
                            className="auth-btn"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    // When not logged in, show Login button
                    <button onClick={handleLogin} className="auth-btn">
                        Login
                    </button>
                )}
                
                {currentUser && (
                    <span 
                        style={{
                            marginLeft: "20px",
                            color: "white",
                            fontSize: "14px"
                        }}
                    >
                        {currentUser.name} ({currentUser.role})
                    </span>
                )}
            </nav>
        </header>
    );
};