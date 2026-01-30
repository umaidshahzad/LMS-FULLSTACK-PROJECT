import { useEffect, useState } from "react";
import { Mark_Attendance, See_Teacher_taught_courses } from "../api/axiosApi";
import "../css/SeeTaughtCourses.css";

export const SeeTaughtCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCourses = async () => {
        try {
            const res = await See_Teacher_taught_courses();
            console.log(res.data.data);
            setCourses(res.data.data || []);
            setError(null);
        } catch (error) {
            console.error("Error fetching courses:", error);
            setError("Failed to fetch courses. Please try again.");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchCourses();
    }, []);

    // Helper function to format date
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    if (loading) {
        return (
            <div className="courses-container">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading your courses...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="courses-container">
                <div className="error-message">
                    <h3>⚠️ Error</h3>
                    <p>{error}</p>
                    <button onClick={fetchCourses} className="retry-btn">
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="courses-container">
            <div className="courses-header">
                <h1>My Taught Courses</h1>
                <div className="courses-stats">
                    <span className="stat-badge">
                        <strong>{courses.length}</strong> {courses.length === 1 ? 'Course' : 'Courses'}
                    </span>
                    <span className="stat-badge">
                        <strong>
                            {courses.reduce((total, course) => total + (course.students?.length || 0), 0)}
                        </strong> Total Students
                    </span>
                </div>
            </div>

            {courses.length === 0 ? (
                <div className="no-courses">
                    <h3>📚 No Courses Found</h3>
                    <p>You are not teaching any courses at the moment.</p>
                </div>
            ) : (
                <div className="courses-grid">
                    {courses.map(course => (
                        <div key={course._id} className="course-card">
                            <div className="course-header">
                                <div className="course-code">{course.code}</div>
                                <div className="course-dept">{course.dept || 'General'}</div>
                            </div>
                            
                            <h3 className="course-title">{course.title}</h3>
                            <p className="course-description">{course.description}</p>
                            
                            <div className="course-info">
                                <div className="info-item">
                                    <span className="info-label">📅 Created:</span>
                                    <span className="info-value">{formatDate(course.createdAt)}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">👥 Students:</span>
                                    <span className="info-value">
                                        {course.students?.length || 0} enrolled
                                    </span>
                                </div>
                            </div>

                            {course.students && course.students.length > 0 && (
                                <div className="students-section">
                                    <h4>Enrolled Students:</h4>
                                    <div className="students-list">
                                        {course.students.map(student => (
                                            <div key={student._id} className="student-item">
                                                <span className="student-name">{student.name}</span>
                                                <span className="student-id">Roll : {student.roll_number}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="course-actions">
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Optional: Add refresh button */}
            <div className="refresh-section">
                <button onClick={fetchCourses} className="refresh-btn">
                    🔄 Refresh Courses
                </button>
            </div>
        </div>
    );
};