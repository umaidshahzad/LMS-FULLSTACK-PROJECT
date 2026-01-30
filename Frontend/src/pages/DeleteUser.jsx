
import { useState } from "react"
import {Delete_User} from "../api/axiosApi"
import "../css/DeleteUser.css"

export const DeleteUser = () => {
    const [formData, setFormData] = useState({
        id: ""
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
            const res=await Delete_User(formData.id);
            alert(res.data.message);
            handleReset();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to fetch students");
            
        }
        
    };

    const handleReset = () => {
        setFormData({
            id: ""
        });
    };

    return (
        <div className="delete-user-container">
            <div className="delete-user-header">
                <h1>Delete User</h1>
                <p>Enter user ID to delete from the system</p>
            </div>

            <form className="delete-user-form" onSubmit={handleSubmit}>
                <h2 className="form-title">Delete User</h2>
                
                <div className="warning-message">
                    <span>⚠️</span>
                    <span>Warning: This action is irreversible. All user data will be permanently deleted.</span>
                </div>
                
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
                            placeholder="Enter user's id in your Database"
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
                            Clear
                        </button>
                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={!formData.id}
                        >
                            Delete User
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};