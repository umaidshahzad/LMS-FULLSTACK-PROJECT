
const Student=require("../models/StudentSchema")
const Course=require("../models/CourseSchema")
const Grade=require("../models/GradeSchema")

exports.AssignGrade = async (req, res) => {
  try {
    if (req.user.role !== "Instructor") {
      return res.status(403).json({
        success: false,
        message: "Only Teachers can assign Grades !!"
      });
    }

    const { roll_number, code } = req.params;
    const { type, marks, total } = req.body;

    if (!type || marks == null || total == null) {
      return res.status(400).json({
        success: false,
        message: "Type, marks and total are required"
      });
    }

    const course = await Course.findOne({ code });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      });
    }

    const student = await Student.findOne({ roll_number });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "STUDENT not found"
      });
    }

    if (!course.students.includes(student._id)) {
      return res.status(400).json({
        success: false,
        message: "Student is not registered in this course"
      });
    }

    const existingGrades = await Grade.findOne({
      student: student._id,
      course: course._id,
      type
    });

    if (existingGrades) {
      return res.status(400).json({
        success: false,
        message: `${type} already assigned for this student`
      });
    }

    // Calculate percentage
    const percentage = (marks / total) * 100;

    // Assign grade based on percentage
    let grade;
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 85) grade = "A";
    else if (percentage >= 80) grade = "A-";
    else if (percentage >= 75) grade = "B+";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 65) grade = "B-";
    else if (percentage >= 60) grade = "C+";
    else if (percentage >= 55) grade = "C";
    else if (percentage >= 50) grade = "C-";
    else if (percentage >= 45) grade = "D+";
    else if (percentage >= 40) grade = "D";
    else grade = "F";

    const Assignedmarks = await Grade.create({
      student: student._id,
      course: course._id,
      type,
      marks,
      total,
      grade
    });

    res.status(200).json({
      success: true,
      message: "Grades assigned successfully",
      Assignedmarks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


exports.SeeAllGrades = async (req, res) => {
  try {
    const { roll_number } = req.params;

    const student = await Student.findOne({ roll_number });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    if (req.user.role !== "Admin" && req.user.id !== student.user.toString()) {
      return res.status(403).json({
        success: false,
        message: "Only Admins or the student can view grades"
      });
    }

    const allGrades = await Grade.find({ student: student._id }).populate({
        path:"student",
        select:"name roll_number"
      }).populate({
        path:"course",
        select:"title code instructor",
        populate:{
          path:"instructor",
          model:"User",
          select:"name email"
        }
      })

    const formattedGrades = allGrades.map(g => {
      const percentage = ((g.marks / g.total) * 100).toFixed(2);
      return {
        course: g.course,
        type: g.type,
        marks: g.marks,
        total: g.total,
        percentage,
        grade: g.grade
      };
    });

    res.status(200).json({
      success: true,
      message: "Grades fetched successfully",
      student: student.name,
      roll_number: student.roll_number,
      grades: formattedGrades
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
