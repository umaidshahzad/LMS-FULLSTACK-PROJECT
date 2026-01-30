import { useState } from 'react';
import "..//css/createUser.css";
import { add_Course } from '../api/axiosApi';

export const AddCourse = () => {
  // State to store form data
  const [formData, setFormData] = useState({
      instructor: '',
      code: '',
      description: '',
      title: '',
      dept:""
  });

  // Handle input changes
  const handleInputChange = (e) => {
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
        
        const res=await add_Course(formData);
        console.log(res.data);
        
        alert(res.data.message);
        handleReset();
        
    } catch (error) {
  alert(error.response?.data?.message || "Something went wrong");
}

  };

  // Reset form
  const handleReset = () => {
    setFormData({
      instructor: '',
      code: '',
      description: '',
      title: '',
      dept:''
    });
  };

  return (
    <div className="create-user-container">
      <div className="create-user-header">
        <h1>Create New Course</h1>
        <p>Enter course details below</p>
      </div>

      <form className="create-user-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="code">Course Code</label>
            <input
              type="text"
              id="code"
              name="code"
              value={formData.code}
              onChange={handleInputChange}
              className="form-input"
              placeholder="CS101"
            />
          </div>

          {/* title Field */}
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Data Structures..."
            />
          </div>

          {/* description Field */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Course is designed to ....."
            />
          </div>

          {/* Roll Number Field */}
          <div className="form-group">
            <label htmlFor="instructor">Instructor ID</label>
            <input
              type="text"
              id="instructor"
              name="instructor"
              value={formData.instructor}
              onChange={handleInputChange}
              className="form-input"
              placeholder="123456789abcdefgh"
            />
          </div>

          {/* Department Field */}
          <div className="form-group">
            <label htmlFor="dept">Department</label>
            <input
              type="text"
              id="dept"
              name="dept"
              value={formData.dept}
              onChange={handleInputChange}
              className="form-input"
              placeholder="CS,EE"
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
            >
              Create User
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};