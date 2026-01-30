import { useEffect, useState } from "react";
import { See_Teacher_taught_courses, Mark_Attendance } from "../api/axiosApi";

export const MarkAttendance = () => {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [attendance, setAttendance] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        See_Teacher_taught_courses()
            .then(res => setCourses(res.data.data || []))
            .catch(err => console.error(err));
    }, []);

    // Course selection screen
    if (!selectedCourse) {
        return (
            <div style={{ padding: "20px" }}>
                <h2>Select Course</h2>
                {courses.map(course => (
                    <div 
                        key={course._id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "15px",
                            margin: "10px",
                            cursor: "pointer"
                        }}
                        onClick={() => setSelectedCourse(course)}
                    >
                        <h3>{course.code} - {course.title}</h3>
                        <p>Students: {course.students?.length || 0}</p>
                    </div>
                ))}
            </div>
        );
    }

    const handleAttendance = (studentId, status) => {
        setAttendance(prev => ({ ...prev, [studentId]: status }));
    };

    const handleSubmit = async () => {
        if (!selectedCourse.students) return;
        
        // Check if all students marked
        const unmarked = selectedCourse.students.filter(
            student => !attendance[student._id]
        );
        
        if (unmarked.length > 0) {
            alert(`Please mark ${unmarked.length} student(s)`);
            return;
        }

        setLoading(true);

        try {
            // Submit attendance for all students
            await Promise.all(
                selectedCourse.students.map(student => 
                    Mark_Attendance(
                        student.roll_number || student._id,
                        selectedCourse.code,
                        { status: attendance[student._id] }
                    )
                )
            );
            
            alert("Attendance submitted!");
            setAttendance({}); 
        } catch (error) {
            alert("Error: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setAttendance({});
    };

    return (
        <div style={{ padding: "20px" }}>
            <button onClick={() => setSelectedCourse(null)}>
                 Back
            </button>
            
            <h2>{selectedCourse.code} - {selectedCourse.title}</h2>
            <p>Date: {new Date().toLocaleDateString()}</p>
            <p>Total Students: {selectedCourse.students?.length || 0}</p>

            {selectedCourse.students?.map((student, index) => (
                <div 
                    key={student._id}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px",
                        margin: "5px 0",
                        border: "1px solid #ddd",
                        borderRadius: "5px"
                    }}
                >
                    <div>
                        <strong>{index + 1}. {student.name}</strong>
                    </div>
                    
                    <div>
                        <button
                            style={{
                                margin: "0 5px",
                                padding: "5px 15px",
                                background: attendance[student._id] === "Present" ? "green" : "white",
                                color: attendance[student._id] === "Present" ? "white" : "black"
                            }}
                            onClick={() => handleAttendance(student._id, "Present")}
                        >
                            Present
                        </button>
                        <button
                            style={{
                                margin: "0 5px",
                                padding: "5px 15px",
                                background: attendance[student._id] === "Absent" ? "red" : "white",
                                color: attendance[student._id] === "Absent" ? "white" : "black"
                            }}
                            onClick={() => handleAttendance(student._id, "Absent")}
                        >
                            Absent
                        </button>
                    </div>
                </div>
            ))}

            <div style={{ marginTop: "20px" }}>
                <p>
                    Present: {Object.values(attendance).filter(s => s === "Present").length} | 
                    Absent: {Object.values(attendance).filter(s => s === "Absent").length}
                </p>
                
                <button 
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{
                        padding: "10px 20px",
                        marginRight: "10px",
                        background: "#2c3e50",
                        color: "white",
                        border: "none",
                        cursor: loading ? "not-allowed" : "pointer"
                    }}
                >
                    {loading ? "Submitting..." : "Submit"}
                </button>
                
                <button 
                    onClick={handleClear}
                    style={{
                        padding: "10px 20px",
                        background: "#e74c3c",
                        color: "white",
                        border: "none",
                        cursor: "pointer"
                    }}
                >
                    Clear All
                </button>
            </div>
        </div>
    );
};