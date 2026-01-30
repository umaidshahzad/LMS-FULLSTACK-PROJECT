import '../css/Home.css';

export const Home=()=> {
  return (
    <div className="home-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          LMS Dashboard
        </div>
        <nav className="sidebar-nav">
          <button>Home</button>
          <button>Students</button>
          <button>Courses</button>
          <button>Attendance</button>
          <button>Grades</button>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn">Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h1>Welcome to LMS</h1>
        <p>Select an option from the sidebar to get started. You can manage students, courses, attendance, and grades all in one place.</p>

        <div className="cards-container">
          <div className="card">
            <h2>Students</h2>
            <p>View, create, update, or delete student profiles.</p>
          </div>
          <div className="card">
            <h2>Courses</h2>
            <p>Add new courses or manage existing courses and registrations.</p>
          </div>
          <div className="card">
            <h2>Attendance</h2>
            <p>Mark or view attendance for students per course.</p>
          </div>
          <div className="card">
            <h2>Grades</h2>
            <p>Assign and view grades for each student in every course.</p>
          </div>
          <div className="card">
            <h2>Reports</h2>
            <p>Generate overall reports for courses and student performance.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
