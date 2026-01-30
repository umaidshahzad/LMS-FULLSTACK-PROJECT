import { getCurrentUser, see_Enrolled_Courses } from "../api/axiosApi";
import "../css/SeeEnrolledCourses.css"
import { useEffect, useState } from "react";

export const SeeEnrolledCourses = () => {
  
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [studentInfo, setStudentInfo] = useState({
    name: "",
    roll_number: "",
    dept: ""
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStudentData = async () => {
    try {
      const res = await getCurrentUser();
      console.log(res.data);
      
      if (res.data.success) {
        const userData = res.data.currentUser;
        const studentInfo = res.data.studentInfo;
        
        setStudentInfo({
          name: userData.name || "Student",
          roll_number: studentInfo?.roll_number || "N/A",
          dept: studentInfo?.dept || "N/A"
        });
      } else {
        setError("Failed to fetch student data");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load student data");
      console.error("Error fetching student data:", error);
    }
  };

  const fetchEnrolledCourses = async () => {
    try {
      const res = await see_Enrolled_Courses();
      setEnrolledCourses(res.data.courses || []);
      console.log(res.data.courses);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load enrolled courses");
      console.error("Error fetching enrolled courses:", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await Promise.all([fetchStudentData(), fetchEnrolledCourses()]);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="enrolled-courses-container">
        <div className="loading">Loading your enrolled courses...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="enrolled-courses-container">
        <div className="error-message">
          Error: {error}
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="enrolled-courses-container">
      <div className="enrolled-courses-header">
        <h1>My Enrolled Courses</h1>
        <p>View all courses you are currently enrolled in</p>
      </div>

      {/* Student Information */}
      <div className="enrolled-info">
        <h2>Student Information</h2>
        <p>
          <strong>Name:</strong> {studentInfo.name}
        </p>
        <p>
          <strong>Roll Number:</strong> {studentInfo.roll_number}
        </p>
        <p>
          <strong>Department:</strong> {studentInfo.dept}
        </p>
        <p>
          <strong>Total Enrolled:</strong> {enrolledCourses.length} course(s)
        </p>
      </div>

      {/* Courses Grid */}
      {enrolledCourses.length === 0 ? (
        <div className="empty-state">
          <p>You are not enrolled in any courses yet.</p>
          <button 
            className="enroll-btn"
            onClick={() => window.location.href = "/seeAllCourses"}
          >
            Browse Available Courses
          </button>
        </div>
      ) : (
        <div className="courses-grid">
          {enrolledCourses.map((course) => (
            <div className="course-card" key={course.code}>
              <div className="course-code">{course.code}</div>
              <h3>{course.title}</h3>
              <p>
                <strong>Description:</strong> {course.description}
              </p>

              {/* Instructor Info */}
              <div className="instructor-info">
                <p>
                  <strong>Instructor:</strong> {course.instructor?.name}
                </p>
                <p>
                  <strong>Email:</strong> {course.instructor?.email}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="course-actions" style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
      
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};