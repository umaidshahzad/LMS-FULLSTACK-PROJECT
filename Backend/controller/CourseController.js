
const Student=require("../models/StudentSchema")
const Course=require("../models/CourseSchema")

require("dotenv").config()

//add course (admin)

exports.AddCourse=async(req,res)=>{
    try {
            if(req.user.role!=="Admin"){
        return res.status(403).json({
            success:false,
            message:"Only Admins can do this !!"
        })
    }
        const {instructor,code,description,title,students,dept}=req.body;
        const existingCOurse=await Course.findOne({code});
        if(existingCOurse){
            return res.status(403).json({message:"This CourseCode already exists",success:false})
        }
        if(!instructor || !code || !description || !title || !dept){
            return res.status(404).json({
                success:false,
                message:"instructor,code,description,title, and dept are required !!!"
            })

        }
        const addedd_course=await Course.create({title,instructor,code,description,students:students || [],dept});
        res.status(200).json({
            success:true,
            message:"Course Added Successfully",
            addedd_course
        })

        
    } catch (error) {
            res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
    
}

//get courses

exports.seeAllCourses=async(req,res)=>{
    try {
        let courses;
        
        courses=await Course.find().populate("instructor","name email").populate("students","name roll_number");
            res.status(200).json({
            success:true,
            courses
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
        
    }

}
exports.SeeEnrolledCourses = async (req, res) => {
  try {
    if (req.user.role !== "Student") {
      return res.status(403).json({
        success: false,
        message: "Only Students can view courses"
      });
    }

    // 1. Find student profile linked to logged-in user
    const student = await Student.findOne({ user: req.user.id });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found"
      });
    }

    // 2. Find courses using Student._id
    const courses = await Course.find({
      students: student._id
    }).populate("instructor", "name email");

    res.status(200).json({
      success: true,
      courses
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

//update course

exports.UpdateCourse=async(req,res)=>{
    try {
        if(req.user.role!=="Admin"){
        return res.status(403).json({
            success:false,
            message:"Only Admins can do this !!"
        })
    }
        
        const {code}=req.params;//course code
        const updated_course=await Course.findOneAndUpdate({code:code},{
        title: req.body.title,
        description: req.body.description,
        instructor: req.body.instructor,
        code:req.body.code
        },{new:true})


            if (!updated_course) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      });
    }
        res.status(200).json({
            success:true,
            message:"Course updated successfully!!!",
            updated_course
        })
        
    } catch (error) {
                res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
    


}

//delete course(admin)

exports.DeleteCourse=async(req,res)=>{
    try {
                if(req.user.role!=="Admin"){
        return res.status(403).json({
            success:false,
            message:"Only Admins can do this !!"
        })}

        const {code}=req.params;//course code
        const deletedCourse=await Course.findOneAndDelete({code:code});
        if(!deletedCourse){
            return res.status(404).json({
                success:false,
                message:"Course does not exist"
            })
        }
        res.status(200).json({
            success:true,
            message:"COurse deleted",
            deletedCourse
        })
        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
}


//regester course(student)

exports.RegisterCourse=async(req,res)=>{
    try {
        if (req.user.role !== "Student") {
      return res.status(403).json({
        success: false,
        message: "Only students can register courses"
      });
    }
        const {code}=req.params;
        const userId=req.user.id;//current logged in user
        const course=await Course.findOne({code});
        if(!course){
            return res.status(404).json({
                success:false,
                message:"course not found"
            })
        }
        const student=await Student.findOne({user:userId});
        if(!student){
            return res.status(404).json({
        success: false,
        message: "Student profile not found"
      });}
      if(course.students.includes(student._id)){
              return res.status(400).json({
        success: false,
        message: "Student already registered in this course"
      });


      }
      course.students.push(student._id);
      await course.save();

        
        res.status(200).json({
            success:true,
            message:"Course regestered successfully"
        })
        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
    



}

//unregester(admin)
exports.UnregesterCourse=async(req,res)=>{
try {
        if(req.user.role!=="Admin"){
        return res.status(403).json({
            success:false,
            message:"Only Admins can unregester this course !!"
        })}
        const {code}=req.params;
        const{studentId}=req.body;
        const course=await Course.findOne({code});
        if(!course){
            return res.status(404).json({
                success:false,
                message:"Course not found"
            })

        }
        const student=await Student.findById(studentId);
        if(!student){
                return res.status(404).json({
                success:false,
                message:"Student not found"
            })

        }
        if(!course.students.includes(student._id)){
                 return res.status(404).json({
                success:false,
                message:"Student not regesterd in this course"
            })

        }
        course.students.pull(student._id);
        await course.save();

       res.status(200).json({
      success: true,
      message: "Student unregistered from course successfully"
    });
} catch (error) {
    res.status(500).json({
        success:false,
        message:error.message
    })
    
}
}

exports.See_teacher_courses = async (req, res) => {
    try {
        // Check if user is an instructor
        if (req.user.role !== "Instructor") {
            return res.status(403).json({
                success: false,
                message: "Only Instructors are allowed to perform this action !!"
            });
        }

        const userId = req.user.id;
        const teacherCourses = await Course.find({ instructor: userId })
            .populate('instructor', 'name email') 
            .populate('students', 'name roll_number email');   
        if (!teacherCourses || teacherCourses.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No courses found for this instructor !!"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Courses retrieved successfully",
            count: teacherCourses.length,
            data: teacherCourses
        });
        
    } catch (error) {
        console.error("Error fetching teacher courses:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}