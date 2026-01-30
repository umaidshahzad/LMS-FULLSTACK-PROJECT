import { useState, useEffect } from 'react';
import "../css/UpdateCourse.css";
import { delete_Course, see_All_Courses, update_Course } from '../api/axiosApi';

export const UpdateCourse = () => {
  // State to store form data
  const [formData, setFormData] = useState({
    originalCode: '',  
    updatedCode: '',  
    title: '',
    description: '',
    instructor: ''
  });

  // State for all courses
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  useEffect(() => {
    const fetchcourses = async () => {
      try {
        const res = await see_All_Courses();
        console.log(res.data.courses);
        setCourses(res.data.courses || res.data);
      } catch (error) {
        alert(error.response?.data?.message || "Failed to fetch courses");
      } finally {
        setLoading(false);
      }
    };

    fetchcourses();
  }, []);

  // Handle course selection
  const handleCourseSelect = (courseCode) => {
    if (courseCode) {
      // Find the selected course
      const selectedCourse = courses.find(course => course.code === courseCode);
      if (selectedCourse) {
        setFormData({
          originalCode: selectedCourse.code || '',
          updatedCode: selectedCourse.code || '',  // Initialize with same code
          title: selectedCourse.title || '',
          description: selectedCourse.description || '',
          instructor: selectedCourse.instructor?._id || selectedCourse.instructor?.email || ''
        });
      }
    } else {
      // Reset form if no course selected
      setFormData({
        originalCode: '',
        updatedCode: '',
        title: '',
        description: '',
        instructor: ''
      });
    }
  };

  // Handle form submission
  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      
      const updateData = {
        code: formData.updatedCode,  
        title: formData.title,
        description: formData.description,
        instructor: formData.instructor
      };
      
      const res = await update_Course(formData.originalCode, updateData);
      alert(res.data.message);
      
      // Refresh courses list after update
      const refreshRes = await see_All_Courses();
      setCourses(refreshRes.data.courses || refreshRes.data);
      
      // Reset form
      handleReset();
      
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update course");
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      originalCode: '',
      updatedCode: '',
      title: '',
      description: '',
      instructor: ''
    });
  };

  const handleDelete=async()=>{
    try {
        const res=await delete_Course(formData.originalCode);
        alert(res.data.message);
        handleReset();
        
    } catch (error) {
         alert(error.response?.data?.message || "Failed to Delete course");
        
    }
  }

  if (loading) {
    return (
      <div className="update-course-container">
        <div className="loading">Loading courses...</div>
      </div>
    );
  }

  return (
    <div className="update-course-container">
      <div className="update-course-header">
        <h1>Update Course</h1>
        <p>Select a course to update its details</p>
      </div>

      <form className="update-course-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Update Course Information</h2>
        
        <div className="form-grid">
          {/* Course Selection Dropdown */}
          <div className="form-group">
            <label htmlFor="courseSelect">Select Course to Update *</label>
            <select
              id="courseSelect"
              className="form-input"
              onChange={(e) => handleCourseSelect(e.target.value)}
              value={formData.originalCode}
            >
              <option value="">-- Select a course --</option>
              {courses.map((course) => (
                <option key={course.code} value={course.code}>
                  {course.code} - {course.title}
                </option>
              ))}
            </select>
          </div>

          {/* Original Course Code (read-only) */}
          <div className="form-group">
            <label htmlFor="originalCode">Current Course Code</label>
            <input
              type="text"
              id="originalCode"
              name="originalCode"
              value={formData.originalCode}
              className="form-input course-code-input"
              placeholder="Select a course first"
              readOnly
            />
            <div className="field-info">This is the current course code</div>
          </div>

          {/* Updated Course Code Field */}
          <div className="form-group">
            <label htmlFor="updatedCode">New Course Code</label>
            <input
              type="text"
              id="updatedCode"
              name="updatedCode"
              value={formData.updatedCode}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter new course code (optional)"
            />
            <div className="field-info">Leave same as current if you don't want to change the code</div>
          </div>

          {/* Course Title Field */}
          <div className="form-group">
            <label htmlFor="title">Course Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Course title will appear here"
            />
          </div>

          {/* Description Field */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Course description will appear here"
              rows="4"
            />
          </div>

          {/* Instructor Field */}
          <div className="form-group">
            <label htmlFor="instructor">Instructor</label>
            <input
              type="text"
              id="instructor"
              name="instructor"
              value={formData.instructor}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Instructor ID/email will appear here"
            />
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Clear Form
            </button>
             <button
              type="button"
              className="submit-btn"
              onClick={handleDelete}
            >
              Delete Course
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={!formData.originalCode}
            >
              Update Course
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};