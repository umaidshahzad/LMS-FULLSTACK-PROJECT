import { useState } from "react"
import {unregister_Course} from "../api/axiosApi"
import "../css/UnregisterCourse.css"

export const UnregisterCourse = () => {
    const [formData, setFormData] = useState({
        code: "",
        studentId: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        
        try {
        const res=await unregister_Course(formData.code,formData.studentId);
        alert(res.data.message);
        console.log('Form data:', formData);
        handleReset();
            
        } catch (error) {
            alert(error.response?.data?.message || "Failed to fetch courses");
            
        }

    };

    const handleReset = () => {
        setFormData({
            code: "",
            studentId: ""
        });
    };

    return (
        <div className="unregister-container">
            <div className="unregister-header">
                <h1>Unregister Student from Course</h1>
                <p>Enter course code and student ID to unregister</p>
            </div>

            <form className="unregister-form" onSubmit={handleSubmit}>
                <h2 className="form-title">Unregistration Details</h2>
                
                <div className="form-grid">
                    {/* Course Code Field */}
                    <div className="form-group">
                        <label htmlFor="code">Course Code *</label>
                        <input
                            type="text"
                            id="code"
                            name="code"
                            value={formData.code}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="CS101"
                            required
                        />
                    </div>

                    {/* Student ID Field */}
                    <div className="form-group">
                        <label htmlFor="studentId">Student ID *</label>
                        <input
                            type="text"
                            id="studentId"
                            name="studentId"
                            value={formData.studentId}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter student ID"
                            required
                        />
                    </div>

                    {/* Form Actions */}
                    <div className="form-actions">
                        <button
                            type="button"
                            className="reset-btn"
                            onClick={handleReset}
                        >
                            Reset
                        </button>
                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={!formData.code || !formData.studentId}
                        >
                            Unregister Student
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};