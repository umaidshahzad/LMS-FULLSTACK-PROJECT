
const Student=require("../models/StudentSchema")
const Course=require("../models/CourseSchema")
const Attendance=require("../models/Attendance")

require("dotenv").config()
exports.MarkAttendance=async(req,res)=>{//teacher
    try {
        if(req.user.role!=="Instructor"){
        return res.status(403).json({
            success:false,
            message:"Only Teachers can mark attendance !!"
        })
    }
        const {roll_number,code}=req.params;//coming from URL
        const{status}=req.body;
        if(!status){
        return res.status(400).json({
        success: false,
        message: "Attendance status is required"
      });

        }
        const student=await Student.findOne({roll_number});
                if(!student){
            return res.status(404).json({
                success:false,
                message:"Student not found"
            })
        }
        const course=await Course.findOne({code});

        if(!course){
            return res.status(404).json({
                success:false,
                message:"Course not found"
            })
        }
        if(!course.students.includes(student._id)){
        return res.status(400).json({
        success: false,
        message: "Student is not registered in this course"
      });

        }
        const today=new Date();
        today.setHours(0,0,0,0);
        const already_marked=await Attendance.findOne({
            student:student._id,
            course:course._id,
            date:{$gte:today}//means greater than equal to , see if from todays 12 am if student is already marled or not

        })
  if (already_marked) {
      return res.status(400).json({
        success: false,
        message: "Attendance already marked for today"
      });
    }
        const attendance=await Attendance.create({
            student:student._id,
            course:course._id,
            status:status
        })
res.status(200).json({
    success:true,
    message:"Attendance Marked",
    attendance
})
        

    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
}

//view attandance of all courses(student and admin)
exports.ViewAttandance=async(req,res)=>{
    try {
        const{roll_number}=req.params;
        const student=await Student.findOne({roll_number});
            if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }
        if(req.user.role!=="Admin" && req.user.id!==student.user.toString()){
            return res.status(403).json({
                success:false,
                message:"You are not allowed to view this student's attendance"
            })
    }
    const attendance=await Attendance.find({student:student._id}).populate({
        path:"student",
        select:"name roll_number"
    }).populate({
        path:"course",
        select:"title code dept instructor",
        populate:{
            path:"instructor",
            model:"User",
            select:"name email role"
        }
    })
    res.status(200).json({
        success:true,
        attendance,
        count:attendance.length
    })
        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
}