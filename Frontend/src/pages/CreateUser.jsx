import { useState } from 'react';
import {CreateUser} from "../api/axiosApi"
import "..//css/createUser.css";

export const Create_User = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    roll_number: '',
    dept: '',
    role: 'Student'
  });

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle role selection
  const handleRoleChange = (role) => {
    setFormData({
      ...formData,
      role: role
    });
  };

  // Handle form submission
  const handleSubmit = async(e) => {
    e.preventDefault();
    
    // Simple regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    
    // Validate email
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }
    
    // Validate password
    if (!passwordRegex.test(formData.password)) {
      alert("Password must be at least 8 characters with uppercase, lowercase, number, and special character");
      return;
    }
    
    // Validate name (at least 2 characters)
    if (formData.name.length < 2) {
      alert("Name must be at least 2 characters");
      return;
    }
    
    // Validate roll number (at least 3 characters)
    if (formData.roll_number.length < 3) {
      alert("Roll number must be at least 3 characters");
      return;
    }
    
    // Validate department (at least 2 characters)
    if (formData.dept.length < 2) {
      alert("Department must be at least 2 characters");
      return;
    }

    try {
        const res = await CreateUser(formData);
        alert(res.data.message);
        handleReset();
    } catch (error) {
        alert(error.response?.data?.message || "Something went wrong");
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      roll_number: '',
      dept: '',
      role: 'Student'
    });
  };

  return (
    <div className="create-user-container">
      <div className="create-user-header">
        <h1>Create New User</h1>
        <p>Enter user details below</p>
      </div>

      <form className="create-user-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter full name"
            />
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="form-input"
              placeholder="user@example.com"
            />
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter password"
            />
          </div>

          {/* Roll Number Field */}
          <div className="form-group">
            <label htmlFor="roll_number">Roll Number</label>
            <input
              type="text"
              id="roll_number"
              name="roll_number"
              value={formData.roll_number}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter roll number"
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
              placeholder="Enter department"
            />
          </div>

          {/* Role Selection */}
          <div className="form-group role-selection">
            <label>User Role</label>
            <div className="role-options">
              <div className="role-option">
                <input
                  type="radio"
                  id="Student"
                  name="role"
                  checked={formData.role === 'Student'}
                  onChange={() => handleRoleChange('Student')}
                />
                <label htmlFor="Student">Student</label>
              </div>
              <div className="role-option">
                <input
                  type="radio"
                  id="Instructor"
                  name="role"
                  checked={formData.role === 'Instructor'}
                  onChange={() => handleRoleChange('Instructor')}
                />
                <label htmlFor="Instructor">Instructor</label>
              </div>
              <div className="role-option">
                <input
                  type="radio"
                  id="Admin"
                  name="role"
                  checked={formData.role === 'Admin'}
                  onChange={() => handleRoleChange('Admin')}
                />
                <label htmlFor="Admin">Admin</label>
              </div>
            </div>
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