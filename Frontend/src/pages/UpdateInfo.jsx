import { useState } from "react"
import "../css/UpdateInfo.css"

export const UpdateInfo = () => {
    // State to store form data
    const [formData, setFormData] = useState({
        id: "",
        email: "",
        password: "",
        name: "",
        roll_number: ""
    });

    const [showPassword, setShowPassword] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // Your API logic here
        console.log('Form data:', formData);
    };

    // Reset form
    const handleReset = () => {
        setFormData({
            id: "",
            email: "",
            password: "",
            name: "",
            roll_number: ""
        });
        setShowPassword(false);
    };

    // Toggle password visibility
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="update-info-container">
            <div className="update-info-header">
                <h1>Update User Information</h1>
                <p>Update user details - Admins can update all fields, users can only update email/password</p>
            </div>

            <form className="update-info-form" onSubmit={handleSubmit}>
                <h2 className="form-title">Update Information</h2>
                
                <div className="form-grid">
                    {/* User ID Field */}
                    <div className="form-group">
                        <label htmlFor="id">User ID *</label>
                        <input
                            type="text"
                            id="id"
                            name="id"
                            value={formData.id}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter user ID"
                            required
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
                            onChange={handleChange}
                            className="form-input"
                            placeholder="newemail@example.com"
                        />
                    </div>

                    {/* Password Field */}
                    <div className="form-group">
                        <label htmlFor="password">New Password</label>
                        <div className="password-container">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Leave empty to keep current password"
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    {/* Name Field (Admin only for students) */}
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter new name"
                        />
                    </div>

                    {/* Roll Number Field (Admin only for students) */}
                    <div className="form-group">
                        <label htmlFor="roll_number">Roll Number</label>
                        <input
                            type="text"
                            id="roll_number"
                            name="roll_number"
                            value={formData.roll_number}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter new roll number"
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
                            disabled={!formData.id}
                        >
                            Update Information
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};