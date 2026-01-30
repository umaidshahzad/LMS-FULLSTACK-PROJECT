import { useEffect, useState } from "react";
import { Get_All_Students } from "../api/axiosApi";
import "../css/GetAllStudents.css";

export const GetAllStudents = () => {
  const [studentsData, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await Get_All_Students();
        console.log(res.data);
        setStudents(res.data.getStudent || res.data);
      } catch (error) {
        alert(error.response?.data?.message || "Failed to fetch students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  return (
    <div className="students-container">
      <h1>All Students</h1>

      {studentsData.length === 0 ? (
        <p className="empty">No students found</p>
      ) : (
        <div className="students-grid">
          {studentsData.map((stud) => (
            <div className="student-card" key={stud.roll_number}>
              <h3>{stud.name}</h3>
              <p><strong>Email:</strong> {stud.email}</p>
              <p><strong>Roll No:</strong> {stud.roll_number}</p>
              <p><strong>Department:</strong> {stud.dept}</p>
              <p><strong>Age:</strong> {stud.age}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
