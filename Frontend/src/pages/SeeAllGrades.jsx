import { useEffect, useState } from "react";
import "../css/ViewGrades.css";
import { getCurrentUser, See_All_Grades} from "../api/axiosApi";

export const SeeAllGrades = () => {
  const [studentInfo, setStudentInfo] = useState({
    name: "",
    roll_number: "",
    dept: ""
  });
  
  const [gradesData, setGradesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const studentRes = await getCurrentUser();
        if (studentRes.data.success) {
          const userData = studentRes.data.currentUser;
          const studInfo = studentRes.data.studentInfo;
          
          setStudentInfo({
            name: userData.name || "Student",
            roll_number: studInfo?.roll_number || "",
            dept: studInfo?.dept || "N/A"
          });

          if (studInfo?.roll_number) {
            const gradesRes = await See_All_Grades(studInfo.roll_number);
            setGradesData(gradesRes.data.grades || []);
          }
        } else {
          setError("Failed to fetch student data");
        }
      } catch (error) {
        setError(error.response?.data?.message || "Failed to load grades");
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="view-grades-container">
        <div className="loading">Loading your grades...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-grades-container">
        <div className="error-state">
          Error: {error}
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="view-grades-container">
      <div className="view-grades-header">
        <h1>My Grades</h1>
        <p>View your academic performance</p>
      </div>

      {/* Student Information */}
      <div className="student-info-card">
        <h2>Student Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Name</span>
            <span className="info-value">{studentInfo.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Roll Number</span>
            <span className="info-value">{studentInfo.roll_number}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Department</span>
            <span className="info-value">{studentInfo.dept}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Total Grades</span>
            <span className="info-value">{gradesData.length}</span>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="grades-results">
        <div className="results-header">
          <h2 className="results-title">Grade Records</h2>
        </div>

        {gradesData.length === 0 ? (
          <div className="no-data">
            <p>No grade records found</p>
          </div>
        ) : (
          <table className="grades-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Instructor</th>
                <th>Type</th>
                <th>Marks</th>
                <th>Percentage</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {gradesData.map((grade, index) => (
                <tr key={index}>
                  <td>
                    <div>
                      <strong>{grade.course?.code || "N/A"}</strong>
                      <div style={{ fontSize: "0.9rem", color: "#94a3b8" }}>
                        {grade.course?.title || "N/A"}
                      </div>
                    </div>
                  </td>
                  <td>
                    {grade.course?.instructor?.name || "N/A"}
                  </td>
                  <td>
                    <span className="grade-type">
                      {grade.type || "N/A"}
                    </span>
                  </td>
                  <td>
                    {grade.marks} / {grade.total}
                  </td>
                  <td>
                    {grade.percentage}%
                  </td>
                  <td>
                    <span 
                      className="grade-badge"
                      style={{
                        backgroundColor: grade.grade === 'F' ? '#fee2e2' : '#d1fae5',
                        color: grade.grade === 'F' ? '#dc2626' : '#065f46'
                      }}
                    >
                      {grade.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};