const router=require("express").Router();
const {signup,login,deleteUser,updateInfo,getAllStudents,createUser, getCurrentUser, logout}=require("../controller/Controller");
const{auth,isAdmin,isStudent,isInstructor}=require("../middlewares/auth");
//course
const{UnregesterCourse,RegisterCourse,DeleteCourse,UpdateCourse,SeeEnrolledCourses,seeAllCourses,AddCourse, See_teacher_courses}=require("../controller/CourseController")
//attendance
const{ViewAttandance,MarkAttendance}=require("../controller/AttendanceController");
// grades
const{AssignGrade,SeeAllGrades}=require("../controller/AssignGrade");
//authentication routes
router.post("/signup",signup);
router.post("/login",login);
//authorize and CRUD routes
router.delete("/deleteUser/:id",auth,isAdmin,deleteUser);
router.put("/updateInfo/:id",auth,updateInfo);
router.get("/getAllStudents",auth,isAdmin,getAllStudents);
router.post("/create",auth,isAdmin,createUser);
//Course routes
router.post("/addCourse",auth,isAdmin,AddCourse);
router.post("/registerCourse/:code",auth,isStudent,RegisterCourse);
router.delete("/unregisterCourse/:code",auth,isAdmin,UnregesterCourse);
router.delete("/deleteCourse/:code",auth,isAdmin,DeleteCourse);
router.put("/updateCourse/:code",auth,isAdmin,UpdateCourse);
router.get("/seeEnrolledCourses",auth,isStudent,SeeEnrolledCourses);
router.get("/seeAllCourses",auth,seeAllCourses);
//attendance routes
router.post("/markAttendance/:roll_number/:code",auth,isInstructor,MarkAttendance);
router.get("/viewAttendance/:roll_number",auth,isStudent,ViewAttandance);
//grades
router.post("/assignGrade/:roll_number/:code",auth,isInstructor,AssignGrade)
router.get("/seeAllGrades/:roll_number",auth,isStudent,SeeAllGrades);
//misc route
router.get("/current-user", auth, getCurrentUser);
router.get("/see-taught-courses",auth,isInstructor,See_teacher_courses);
router.post("/logout",auth,logout);
module.exports=router;
