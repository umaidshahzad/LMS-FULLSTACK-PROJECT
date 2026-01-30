import { useEffect, useState } from "react";
import "../css/ViewAttendance.css";
import { getCurrentUser, View_Attendance } from "../api/axiosApi";

export const ViewAttendance = () => {
  const [studentInfo, setStudentInfo] = useState({
    name: "",
    roll_number: "",
    dept: ""
  });
  
  const [attendanceData, setAttendanceData] = useState([]);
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
            const attendanceRes = await View_Attendance(studInfo.roll_number);
            setAttendanceData(attendanceRes.data.attendance || []);
          }
        } else {
          setError("Failed to fetch student data");
        }
      } catch (error) {
        setError(error.response?.data?.message || "Failed to load attendance data");
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const calculateStats = () => {
    if (attendanceData.length === 0) return { present: 0, absent: 0 };
    
    const present = attendanceData.filter(a => 
      a.status?.toLowerCase() === "present"
    ).length;
    
    const absent = attendanceData.filter(a => 
      a.status?.toLowerCase() === "absent"
    ).length;
    
    return { present, absent };
  };

  const stats = calculateStats();

  if (loading) {
    return (
      <div className="view-attendance-container">
        <div className="loading">Loading your attendance records...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-attendance-container">
        <div className="error-state">
          Error: {error}
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="view-attendance-container">
      <div className="view-attendance-header">
        <h1>My Attendance</h1>
        <p>View your attendance records for all courses</p>
      </div>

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
            <span className="info-label">Total Records</span>
            <span className="info-value">{attendanceData.length}</span>
          </div>
        </div>
      </div>

      <div className="attendance-results">
        <div className="results-header">
          <h2 className="results-title">Attendance Records</h2>
          
          {attendanceData.length > 0 && (
            <div className="summary-stats">
              <div className="stat-item">
                <div className="stat-value">{stats.present}</div>
                <div className="stat-label">Present</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{stats.absent}</div>
                <div className="stat-label">Absent</div>
              </div>
            </div>
          )}
        </div>

        {attendanceData.length === 0 ? (
          <div className="no-data">
            <p>No attendance records found</p>
          </div>
        ) : (
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Course</th>
                <th>Instructor</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((record, index) => (
                <tr key={index}>
                  <td>
                    {record.date 
                      ? new Date(record.date).toLocaleDateString() 
                      : new Date().toLocaleDateString()}
                  </td>
                  <td>
                    <div>
                      <strong>{record.course?.code || "N/A"}</strong>
                      <div style={{ fontSize: "0.9rem", color: "#94a3b8" }}>
                        {record.course?.title || "N/A"}
                      </div>
                    </div>
                  </td>
                  <td>
                    {record.course?.instructor?.name || "N/A"}
                  </td>
                  <td>
                    <span className={`status-${record.status?.toLowerCase() || "absent"}`}>
                      {record.status || "Absent"}
                    </span>
                  </td>
                  <td>{record.remarks || "No remarks"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};