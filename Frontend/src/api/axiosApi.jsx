import axios from "axios";

export const api=axios.create({
    baseURL:"/api/v1",
    withCredentials:true
});

// export const ClearAuthToken=()=>{
//   delete api.defaults.headers.common['Authorization'];
//   sessionStorage.removeItem("token");
//   localStorage.removeItem("token");
// }

// api.interceptors.request.use(
//   (config)=>{
//     const token=sessionStorage.getItem("token") || localStorage.getItem("token");
//     if(token){
//       config.headers.Authorization=`Bearer ${token}`;
//     }
//     return config;
//   },(error)=>Promise.reject(error)
// )



//signup
export const Sign_Up=(data)=>{
    return api.post("/signup",data);
}

//login
export const LogIn=(data)=>{
    return api.post("/login",data);
    
}
export const LogOut=()=>{
  return api.post("/logout");
}
export const See_Teacher_taught_courses=()=>{
  return api.get("/see-taught-courses");
}

//authorize and CRUD routes
export const getCurrentUser = () => {
  return api.get("/current-user");
};
export const Delete_User=(id)=>{
    return api.delete(`/deleteUser/${id}`);
}
export const Update_Info=(id,data)=>{
    return api.put(`/updateInfo/${id}`,data);
}

export const Get_All_Students=()=>{
    return api.get("/getAllStudents");
}

export const CreateUser=(data)=>{
    return api.post("/create",data);
}

//Course routes

export const add_Course = (data) => {
  return api.post("/addCourse", data);
};

export const register_Course = (code) => {
  return api.post(`/registerCourse/${code}`);
};

export const unregister_Course = (code, studentId) => {
  return api.delete(`/unregisterCourse/${code}`, { data:{studentId} });
};

export const update_Course = (code, data) => {
  return api.put(`/updateCourse/${code}`, data);
};

export const delete_Course = (code) => {
  return api.delete(`/deleteCourse/${code}`);
};

export const see_All_Courses = () => {
  return api.get("/seeAllCourses");
};

export const see_Enrolled_Courses = () => {
  return api.get("/seeEnrolledCourses");
};

//attendance routes

export const Mark_Attendance=(roll_number,code,data)=>{
    return api.post(`/markAttendance/${roll_number}/${code}`,data)
}

export const View_Attendance=(roll_number)=>{
return api.get(`/viewAttendance/${roll_number}`);
}

//grades

export const Assign_Grade=(roll_number,code,data)=>{
    return api.post(`/assignGrade/${roll_number}/${code}`,data);
}

export const See_All_Grades=(roll_number)=>{
    return api.get(`/seeAllGrades/${roll_number}`)
}
