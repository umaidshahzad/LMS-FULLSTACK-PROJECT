import { useEffect, useState } from "react";
import { see_All_Courses } from "../api/axiosApi";
import "../css/SeeAllCourses.css"

export const SeeAllCourses = () => {
  const [coursesData, setcourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchcourses = async () => {
      try {
        const res = await see_All_Courses();
        console.log(res.data.courses);
        setcourses(res.data.courses || res.data);
      } catch (error) {
        alert(error.response?.data?.message || "Failed to fetch courses");
      } finally {
        setLoading(false);
      }
    };

    fetchcourses();
  }, []);

  if (loading) {
    return <div className="loading">Loading courses...</div>;
  }

  return (
    <div className="courses-container">
      <h1>All courses</h1>

      {coursesData.length === 0 ? (
        <p className="empty">No courses found</p>
      ) : (
        <div className="courses-grid">
          {coursesData.map((course) => (
            <div className="course-card" key={course.code}>
                <h3>{course.code}</h3>
              <h3>{course.title}</h3>
              <p><strong>Description:</strong> {course.description}</p>
              <p><strong>Instructor:</strong> {course.instructor.name}</p>
              <p><strong>Instructor Email :</strong> {course.instructor.email}</p>
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
