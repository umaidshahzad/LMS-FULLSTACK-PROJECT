import { useState, useEffect } from "react";
import { See_Teacher_taught_courses, Assign_Grade } from "../api/axiosApi";

export const AssignGrade = () => {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [grades, setGrades] = useState({});
    const [loading, setLoading] = useState(false);

    // Load courses
    useEffect(() => {
        See_Teacher_taught_courses()
            .then(res => setCourses(res.data.data || []));
    }, []);

    // Show course list
    if (!selectedCourse) {
        return (
            <div>
                <h2>Select Course</h2>
                {courses.map(course => (
                    <div 
                        key={course._id}  // FIXED: Use _id for courses
                        onClick={() => setSelectedCourse(course)}
                        style={{ 
                            border: "1px solid gray", 
                            padding: "10px", 
                            margin: "5px",
                            cursor: "pointer" 
                        }}
                    >
                        <h3>{course.code}</h3>
                        <p>{course.title}</p>
                    </div>
                ))}
            </div>
        );
    }

    // Handle input change for a student
    const handleInput = (studentId, field, value) => {
        setGrades(prev => ({
            ...prev,
            [studentId]: {
                ...prev[studentId],
                [field]: value
            }
        }));
    };

    // Submit all grades
    const submitGrades = async () => {
        setLoading(true);
        
        try {
            // Check if all students have data
            let allFilled = true;
            for (const student of selectedCourse.students) {
                const gradeData = grades[student._id];  // Use _id as key
                if (!gradeData?.type || !gradeData?.obtained || !gradeData?.total) {
                    allFilled = false;
                    break;
                }
            }
            
            if (!allFilled) {
                alert("Please fill all fields for all students!");
                setLoading(false);
                return;
            }

            // Submit grades
            for (const student of selectedCourse.students) {
                const gradeData = grades[student._id];  // Use _id to get data
                
                // IMPORTANT: Check what identifier your backend needs
                // If backend needs roll_number, check if student has it
                const studentIdentifier = student.roll_number || student._id;
                
                await Assign_Grade(
                    studentIdentifier,
                    selectedCourse.code,
                    {
                        type: gradeData.type,
                        marks: Number(gradeData.obtained),
                        total: Number(gradeData.total)
                    }
                );
            }
            
            alert("Grades assigned!");
            setGrades({});
        } catch (error) {
            alert("Error: " + error.message);
            console.error("Full error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <button onClick={() => setSelectedCourse(null)}>← Back</button>
            <h2>Assign Grades: {selectedCourse.code}</h2>
            
            {selectedCourse.students?.map((student, index) => (
                <div key={student._id} style={{  // FIXED: Use _id for key
                    border: "1px solid #ccc", 
                    padding: "15px", 
                    margin: "10px 0" 
                }}>
                    <h4>{index + 1}. {student.name}</h4>
                    
                    {/* Debug: Check what data student has */}
                    {/* <p>Student ID: {student._id}</p>
                    <p>Roll number: {student.roll_number || "No roll number"}</p> */}
                    
                    <div style={{ marginTop: "10px" }}>
                        <input
                            placeholder="Type (Quiz, Assignment...)"
                            value={grades[student._id]?.type || ""}  // FIXED: Use _id
                            onChange={(e) => handleInput(student._id, "type", e.target.value)}  // FIXED: Use _id
                            style={{ marginRight: "10px", padding: "5px" }}
                        />
                        
                        <input
                            type="number"
                            placeholder="Obtained marks"
                            value={grades[student._id]?.obtained || ""}  // FIXED: Use _id
                            onChange={(e) => handleInput(student._id, "obtained", e.target.value)}  // FIXED: Use _id
                            style={{ marginRight: "10px", padding: "5px", width: "100px" }}
                        />
                        
                        <input
                            type="number"
                            placeholder="Total marks"
                            value={grades[student._id]?.total || ""}  // FIXED: Use _id
                            onChange={(e) => handleInput(student._id, "total", e.target.value)}  // FIXED: Use _id
                            style={{ marginRight: "10px", padding: "5px", width: "100px" }}
                        />
                    </div>
                </div>
            ))}
            
            <button 
                onClick={submitGrades}
                disabled={loading}
                style={{ 
                    padding: "10px 20px", 
                    background: "blue", 
                    color: "white",
                    marginTop: "20px"
                }}
            >
                {loading ? "Saving..." : "Save All Grades"}
            </button>
        </div>
    );
};