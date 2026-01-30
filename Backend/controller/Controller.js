const User=require("../models/userSchema")
const Student=require("../models/StudentSchema")
const Course=require("../models/CourseSchema")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
require("dotenv").config()
exports.signup=async(req,res)=>{
const{name,email,password}=req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }
const existingUser=await User.findOne({email});
if(existingUser){
    return res.status(400).json({
        success:false,
        message:"User already exist"
    })
}
let hashPassword=await bcrypt.hash(password,10);

const user= await User.create({name,email,password:hashPassword,role:"Admin"})
res.status(201).json({success:true,message:"User Created",userId:user._id});
}

exports.login=async(req,res)=>{
    const{email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            success:false,
            message:"Fill all the credentials"
        })
    }
    const userFound=await User.findOne({email})
    if(!userFound){
        return res.status(404).json({
            success:false,
            message:"User Not Found"
        })
    }
    if(await bcrypt.compare(password,userFound.password)){
        const payload={
            id:userFound._id,
            email:userFound.email,
            role:userFound.role,
            
        }
        const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"7d"})
        res.cookie("token",token,{httpOnly:true});
        return res.status(200).json({
            message:"Logged in Successfully",
            token,
            role:userFound.role
        })
    }else {
            return res.status(401).json({
                success: false,
                message: "Password Incorrect"
            });
        }

    
}
exports.logout = async (req, res) => {
    try {
        res.clearCookie("token");
        
        res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

//create student(admin)
//create student or instructor (admin)
exports.createUser = async (req, res) => {
  try {
    // Only Admin can create users
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Only Admins can do this !!"
      });
    }

    const { name, email, password, roll_number, dept, age, role } = req.body;

    // Validate role
    if (role !== "Student" && role !== "Instructor") {
      return res.status(400).json({
        success: false,
        message: "Role must be 'Student' or 'Instructor'"
      });
    }

    // Email uniqueness check
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    // ✅ Roll number check BEFORE creating user
    if (role === "Student") {
      if (!roll_number) {
        return res.status(400).json({
          success: false,
          message: "roll_number is required for Student"
        });
      }

      const existingStudent = await Student.findOne({ roll_number });
      if (existingStudent) {
        return res.status(409).json({
          success: false,
          message: "Student with this roll number already exists"
        });
      }
    }

    // Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role
    });

    let createdEntity = null;

    // Create Student profile if role is Student
    if (role === "Student") {
      createdEntity = await Student.create({
        user: user._id,
        name,
        roll_number,
        dept,
        age,
        createdBy: req.user.id
      });
    }

    res.status(201).json({
      success: true,
      message: `${role} created successfully`,
      user,
      createdEntity
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


//get
exports.getAllStudents=async(req,res)=>{
    if(req.user.role!=="Admin"){
        return res.status(403).json({
            success:false,
            message:"Only Admins can do this !!"
        })
    }
    const getStudent=await Student.find();
    res.status(200).json({
        getStudent,
        message:"Students Fetched Successfullly"
    })}
exports.getCurrentUser=async(req,res)=>{
  try {
    const currentUser=await User.findById(req.user.id).select('-password');
    let studentInfo=null;
    if(currentUser.role==="Student"){
      studentInfo=await Student.findOne({user:currentUser._id});
    }
    res.status(200).json({
      success:true,
      currentUser,
      studentInfo
    })
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  
    
  }
}
    //update info(admin and user)
exports.updateInfo = async (req, res) => {
  try {
    const { id } = req.params; 

    const user = await User.findById(id);
    if(!user){
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Only Admin or the user themselves can update
    if(req.user.role !== "Admin" && req.user.id !== user._id.toString()){
      return res.status(403).json({
        success: false,
        message: "Only Admin or the user themselves can update this profile !!"
      });
    }

    const updatedUser = await User.findByIdAndUpdate(id, {
      email: req.body.email,
      ...(req.body.password ? { password: await bcrypt.hash(req.body.password, 10) } : {})
    }, { new: true });

    let updatedStudent = null;

    if(user.role === "Student") {
      // For students, check who is making the request
      if(req.user.role === "Admin") {
        // Admin can update all student fields
        updatedStudent = await Student.findOneAndUpdate(
          { user: user._id },
          {
            name: req.body.name,
            roll_number: req.body.roll_number
          },
          { new: true }
        );
      } 
    }

    res.status(200).json({
      success: true,
      message: `${user.role} info updated successfully`,
      updatedUser,
      updatedStudent
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params; // User._id

    const user = await User.findById(id);
    if(!user){
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if(req.user.role !== "Admin"){
      return res.status(403).json({
        success: false,
        message: "Only Admins can delete users"
      });
    }

    if(user.role === "Student"){
      await Student.findOneAndDelete({ user: user._id });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: `${user.role} deleted successfully`
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
