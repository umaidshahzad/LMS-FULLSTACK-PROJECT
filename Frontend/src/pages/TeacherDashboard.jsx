import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import "../css/TeacherDashboard.css";
import { getCurrentUser, See_Teacher_taught_courses } from "../api/axiosApi";

export const TeacherDashboard = () => {
  const navigate = useNavigate();
  
  // State for teacher info
  const [teacherInfo, setTeacherInfo] = useState({
    name: "",
    email: "",
    dept: "",
  });
  const [totalCourses, setTotalCourses] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);

  const fetchUser = async () => {
    try {
        const res = await getCurrentUser();
        //console.log("current user : ",res.data);
        setTeacherInfo(res.data.currentUser);
    } catch (error) {
        console.error("Error fetching user:", error);
    }
  };

  const fetchTaughtCourses = async () => {
    try {
        const res = await See_Teacher_taught_courses();
        //console.log("Courses response:", res.data);
        
        const courseCount = res.data.count || 0;
        setTotalCourses(courseCount);
        const coursesArray = res.data.data || [];
        let studentCount = 0;
        
        coursesArray.forEach(course => {
            studentCount += course.students?.length || 0;
        });
        
        setTotalStudents(studentCount);
        
    } catch (error) {
        console.error("Error fetching courses:", error);
        setTotalCourses(0);
        setTotalStudents(0);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchTaughtCourses();
  }, []);

  const teacherActions = [
    {
      title: "View My Courses",
      description: "See courses you are teaching",
      icon: "📋",
      path: "/see-taught-courses"
    },
    {
      title: "Mark Attendance",
      description: "Record attendance for your students",
      icon: "✅",
      path: "/markAttendance"
    },
    {
      title: "Assign Grades",
      description: "Assign grades to your students",
      icon: "📊",
      path: "/assignGrade"
    },
  ];

  return (
    <div className="teacher-dashboard">
      <div className="teacher-header">
        <h1>Teacher Dashboard</h1>
        <p>Manage your courses, attendance, and student grades</p>
      </div>

      {/* Teacher Information Card */}
      <div className="teacher-info-card">
        <h2>Teacher Information</h2>
        <div className="teacher-info-grid">
          <div className="info-item">
            <span className="info-label">Name</span>
            <span className="info-value">{teacherInfo.name || "Loading..."}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Email</span>
            <span className="info-value">{teacherInfo.email || "Loading..."}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Department</span>
            <span className="info-value">{teacherInfo.dept || "Loading..."}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Courses Teaching</span>
            <span className="info-value">{totalCourses}</span>
          </div>
        </div>
      </div>

      {/* Teacher Statistics */}
      <div className="stats-section">
        <h2 className="action-title">Quick Stats</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{totalCourses}</div>
            <div className="stat-label">Courses Teaching</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{totalStudents}</div>
            <div className="stat-label">Total Students</div>
          </div>
        </div>
      </div>

      {/* Teacher Actions */}
      <div className="action-container">
        <h2 className="action-title">Teacher Actions</h2>
        <div className="action-grid">
          {teacherActions.map(action => (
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
    </div>
  );
};