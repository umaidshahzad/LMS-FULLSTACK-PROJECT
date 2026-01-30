import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import './App.css';

// Import components
import { App_Layout } from './layouts/App_Layout';
import { Error } from './pages/Error';
import { Home } from './pages/Home';
import { Register } from './pages/Register';
import { SignIn } from './pages/SignIn';
import { DeleteUser } from './pages/DeleteUser';
import { UpdateInfo } from './pages/UpdateInfo';
import { GetAllStudents } from './pages/GetAllStudents';
import { Create_User } from './pages/CreateUser';
import { AddCourse } from './pages/AddCourse';
import { RegisterCourse } from './pages/RegisterCourse';
import { UnregisterCourse } from './pages/UnregisterCourse';
import { SeeAllCourses } from './pages/SeeAllCourses';
import { SeeEnrolledCourses } from './pages/SeeEnrolledCourses';
import { MarkAttendance } from './pages/MarkAttendance';
import { ViewAttendance } from './pages/ViewAttendance';
import { AssignGrade } from './pages/AssignGrade';
import { SeeAllGrades } from './pages/SeeAllGrades';
import { AdminDashboard } from './pages/AdminDashboard';
import { StudentDashboard } from './pages/StudentDashboard';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { UpdateCourse } from './pages/UpdateCourse';
import { DeleteCourse } from './pages/DeleteCourse';
import { SeeTaughtCourses } from './pages/SeeTaughtCourses';

// Import ProtectedRoute
import { ProtectedRoute } from './pages/ProtectedRoute';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <App_Layout />,
      errorElement: <Error />,
      children: [
        {
          path: "/",
          element: <Navigate to="/sign-in" replace />,
          index: true
        },
        // Public routes (no protection needed)
        {
          path: "/sign-up",
          element: <Register />
        },
        {
          path: "/sign-in",
          element: <SignIn />
        },
        
        // ADMIN ONLY ROUTES
        {
          path: "/adminDashboard",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          )
        },
        {
          path: "/deleteUser",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <DeleteUser />
            </ProtectedRoute>
          )
        },
        {
          path: "/deleteUser/:id",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <DeleteUser />
            </ProtectedRoute>
          )
        },
        {
          path: "/updateInfo",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <UpdateInfo />
            </ProtectedRoute>
          )
        },
        {
          path: "/updateInfo/:id",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <UpdateInfo />
            </ProtectedRoute>
          )
        },
        {
          path: "/getAllStudents",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <GetAllStudents />
            </ProtectedRoute>
          )
        },
        {
          path: "/createUser",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Create_User />
            </ProtectedRoute>
          )
        },
        {
          path: "/add-course",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AddCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/deleteCourse",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <DeleteCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/deleteCourse/:code",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <DeleteCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/updateCourse",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <UpdateCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/updateCourse/:code",
          element: (
            <ProtectedRoute allowedRoles={["Admin"]}>
              <UpdateCourse />
            </ProtectedRoute>
          )
        },
        
        // INSTRUCTOR ONLY ROUTES
        {
          path: "/teacherDashBoard",
          element: (
            <ProtectedRoute allowedRoles={["Instructor"]}>
              <TeacherDashboard />
            </ProtectedRoute>
          )
        },
        {
          path: "/see-taught-courses",
          element: (
            <ProtectedRoute allowedRoles={["Instructor"]}>
              <SeeTaughtCourses />
            </ProtectedRoute>
          )
        },
        {
          path: "/markAttendance",
          element: (
            <ProtectedRoute allowedRoles={["Instructor"]}>
              <MarkAttendance />
            </ProtectedRoute>
          )
        },
        {
          path: "/markAttendance/:roll_number/:code",
          element: (
            <ProtectedRoute allowedRoles={["Instructor"]}>
              <MarkAttendance />
            </ProtectedRoute>
          )
        },
        {
          path: "/assignGrade",
          element: (
            <ProtectedRoute allowedRoles={["Instructor"]}>
              <AssignGrade />
            </ProtectedRoute>
          )
        },
        {
          path: "/assignGrade/:roll_number/:code",
          element: (
            <ProtectedRoute allowedRoles={["Instructor"]}>
              <AssignGrade />
            </ProtectedRoute>
          )
        },
        
        // STUDENT ONLY ROUTES
        {
          path: "/studentDashBoard",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          )
        },
        {
          path: "/registerCourse",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <RegisterCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/registerCourse/:code",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <RegisterCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/unregisterCourse",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <UnregisterCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/unregisterCourse/:code",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <UnregisterCourse />
            </ProtectedRoute>
          )
        },
        {
          path: "/seeEnrolledCourses",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <SeeEnrolledCourses />
            </ProtectedRoute>
          )
        },
        {
          path: "/viewAttendance",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <ViewAttendance />
            </ProtectedRoute>
          )
        },
        {
          path: "/viewAttendance/:roll_number",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <ViewAttendance />
            </ProtectedRoute>
          )
        },
        {
          path: "/seeAllGrades",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <SeeAllGrades />
            </ProtectedRoute>
          )
        },
        {
          path: "/seeAllGrades/:roll_number",
          element: (
            <ProtectedRoute allowedRoles={["Student"]}>
              <SeeAllGrades />
            </ProtectedRoute>
          )
        },
        
        // PUBLIC ROUTES (accessible to all logged in users)
        {
          path: "/seeAllCourses",
          element: (
            <ProtectedRoute>
              <SeeAllCourses />
            </ProtectedRoute>
          )
        },
        {
          path: "/home",
          element: (
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          )
        },
        
        // Catch all route - redirect to login
        {
          path: "*",
          element: <Navigate to="/sign-in" replace />
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;