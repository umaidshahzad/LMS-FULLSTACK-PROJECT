import { useEffect, useState } from 'react';
import '../css/Auth.css';
import { getCurrentUser, LogIn } from '../api/axiosApi';
import { useNavigate } from 'react-router';

// export const SignIn=()=> {
//     const[email,setEmail]=useState("");
//     const[password,setPassword]=useState("");
//     const[error,setError]=useState("");
//     const navigate=useNavigate();
//       const fetchUser = async () => {
//         try {
//             const res = await getCurrentUser();
//             console.log("current user : ",res.data);
            
//         } catch (error) {
//             console.error("Error fetching user:", error);
//         }
//       };
//     const handleSubmit=async(e)=>{
//         e.preventDefault();
//         setError("");
//     try {
//         const res=await LogIn({email,password});
//         sessionStorage.setItem("token",res.data.token);
//         const role=res.data.role;
//         if(role==="Student") navigate("/studentDashBoard");
//         else if(role==="Admin") navigate("/adminDashboard");
//         else navigate("/teacherDashBoard");
        
//     } catch (error) {
//         setError(err.response?.data?.message || "Login failed");
//         alert(error.message);
        
//     }

//     }
//     useEffect(()=>{
//       fetchUser();
//     },[])

//   return (
//     <div className="signin-container">
//       <form className="signin-form" onSubmit={handleSubmit}>
//         <h2>LMS Sign In</h2>
//         {error && <div className="error">{error}</div>}

//         <label>Email</label>
//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <label>Password</label>
//         <input
//           type="password"
//           placeholder="Enter your password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Sign In</button>
//       </form>
//     </div>
//   );
// }




export const SignIn = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Check if user is already logged in
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await getCurrentUser();
                const role = res.data.currentUser.role;
                if (role === "Student") navigate("/studentDashBoard");
                else if (role === "Admin") navigate("/adminDashboard");
                else if (role === "Instructor") navigate("/teacherDashBoard");
                
            } catch (error) {
                //console.log("Not logged in, showing login form");
            }
        };
        
        checkAuth();
    }, [navigate]);

const handleSubmit = async(e) => {
    e.preventDefault();
    try {
        const res = await LogIn({email,password});
        sessionStorage.setItem("token", res.data.token);
        sessionStorage.setItem("userRole", res.data.role); 
        //console.log("User role stored:", res.data.role); 
        
        const role = res.data.role;
        if(role === "Student") navigate("/studentDashBoard");
        else if(role === "Admin") navigate("/adminDashboard");
        else navigate("/teacherDashBoard");
        
    } catch (error) {
        alert(error.message);
    }
}

    return (
        <div className="signin-container">
            <form className="signin-form" onSubmit={handleSubmit}>
                <h2>LMS Sign In</h2>
                {error && <div className="error">{error}</div>}

                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Signing In..." : "Sign In"}
                </button>
            </form>
        </div>
    );
};