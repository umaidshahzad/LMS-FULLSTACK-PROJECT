import { useState } from "react";
import "../css/RegisterCourse.css";
import { register_Course } from "../api/axiosApi";

export const RegisterCourse = () => {
  // State for form data
  const [formData, setFormData] = useState({
    code: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
        const res=await register_Course(formData.code);
        alert(res.data.message);
        handleReset();

    } catch (error) {
        alert(error.response?.data?.message || "Failed to load student data");
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      code: ""
    });
  };

  return (
    <div className="register-course-container">
      <div className="register-course-header">
        <h1>Register for Course</h1>
        <p>Enter course code to register for a new course</p>
      </div>

      <form className="register-course-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Course Registration</h2>
        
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
              placeholder="Enter course code (e.g., CS101)"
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
              disabled={!formData.code}
            >
              Register Course
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};