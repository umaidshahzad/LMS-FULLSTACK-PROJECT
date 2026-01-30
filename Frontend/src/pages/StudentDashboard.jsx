import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { getCurrentUser } from "../api/axiosApi";
import "../css/StudentDashboard.css"

export const StudentDashboard = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch student data on component mount
  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        setLoading(true);
        const res = await getCurrentUser();
        //console.log(res.data);
        
        if (res.data.success) {
          // Combine user and student info
          const userData = res.data.currentUser;
          const studentInfo = res.data.studentInfo;
          
          setStudentData({
            name: userData.name || "Student",
            email: userData.email,
            roll_number: studentInfo?.roll_number || "N/A",
            dept: studentInfo?.dept || "N/A",
            role: userData.role
          });
        } else {
          setError("Failed to fetch student data");
        }
      } catch (error) {
        setError(error.response?.data?.message || "Failed to load student data");
        console.error("Error fetching student data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, []);

  // Student actions
  const studentActions = [
    {
      title: "View Enrolled Courses",
      description: "See all courses you are currently enrolled in",
      icon: "📚",
      path: "/seeEnrolledCourses"
    },
    {
      title: "View All Courses",
      description: "Browse all available courses in the system",
      icon: "📋",
      path: "/seeAllCourses"
    },
    {
      title: "Register for Course",
      description: "Enroll in a new course",
      icon: "📝",
      path: studentData ? `/registerCourse` : "#"
    },
    {
      title: "View Attendance",
      description: "Check your attendance records",
      icon: "✅",
      path: studentData ? `/viewAttendance/${studentData.roll_number}` : "#"
    },
    {
      title: "View Grades",
      description: "See your grades and academic performance",
      icon: "📊",
      path: studentData ? `/seeAllGrades/${studentData.roll_number}` : "#"
    }
  ];

  if (loading) {
    return (
      <div className="student-dashboard">
        <div className="student-main">
          <div className="loading">Loading student data...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-dashboard">
        <div className="student-main">
          <div className="error-message">
            Error: {error}
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="student-dashboard">
      <main className="student-main">
        <header className="student-header">
          <h1>Student Dashboard</h1>
          <p>Welcome back! Manage your courses, attendance, and academic progress.</p>
        </header>

        {/* Student Information Card */}
        {studentData && (
          <div className="welcome-info">
            <h2>Welcome, {studentData.name}</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Roll Number</span>
                <span className="info-value">{studentData.roll_number}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">{studentData.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Department</span>
                <span className="info-value">{studentData.dept}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Age</span>
                <span className="info-value">{studentData.age}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Role</span>
                <span className="info-value">{studentData.role}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className="info-value">Active</span>
              </div>
            </div>
          </div>
        )}

        {/* Student Actions */}
        <div className="action-container">
          <h2 className="action-title">Student Actions</h2>
          
          <div className="action-grid">
            {studentActions.map(action => (
              <div 
                key={action.title} 
                className="action-card"
                onClick={() => studentData && navigate(action.path)}
                style={{ cursor: studentData ? 'pointer' : 'not-allowed' }}
              >
                <h3>
                  <span className="action-icon">{action.icon}</span>
                  {action.title}
                </h3>
                <p>{action.description}</p>
                <div className="action-status">
                  <span>{studentData ? "Click to view" : "Loading..."}</span>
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