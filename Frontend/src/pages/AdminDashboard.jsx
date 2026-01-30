import { useNavigate } from "react-router";
import "../css/AdminDash.css"

export const AdminDashboard = () => {
  
  const navigate=useNavigate();
const adminActions = [
  {
    title: "Create User",
    description: "Add new students, instructors, or administrators",
    icon: "👤",
    path: "/createUser"
  },
  {
    title: "View All Students",
    description: "Browse all registered students",
    icon: "👥",
    path: "/getAllStudents"
  },
  {
    title: "Add Course",
    description: "Create a new course",
    icon: "📚",
    path: "/add-course"
  },
  {
    title: "View All Courses",
    description: "See all available courses",
    icon: "📋",
    path: "/seeAllCourses"
  },
  {
    title: "Update Course",
    description: "Modify course details",
    icon: "✏️",
    path: "/updateCourse"
  },
  {
    title: "Unregister Student",
    description: "Remove student from course",
    icon: "🚫",
    path: "/unregisterCourse"
  },
    {
    title: "Delete User",
    description: "Remove User from course",
    icon: "🚫",
    path: "/deleteUser"
  }
];





  return (
    <div className="admin-dashboard">
 

      {/* Main Content - Focused on admin actions */}
      <main className="admin-main">
        <header className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Manage users, courses, and system operations. Click on any action below to get started.</p>
        </header>

        <div className="action-container">
          <h2 className="action-title">Admin Actions</h2>
          
          <div className="action-grid">
            {adminActions.map(action => (
              <div 
                key={action.title} 
                className="action-card"
                onClick={() => navigate(action.path)}
              >
                <h3>
                  <span className="action-icon">{action.icon}</span>
                  {action.title}
                </h3>
                <p>{action.description}</p>
                <div className="action-status">
                  <span>Click to execute</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

    </div>
  );
};