const mongoose = require("mongoose");

const GradeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Student" },
  course: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Course" },
  type: { type: String, required: true, enum: ["Assignment", "Quiz", "Midterm", "Final", "Project"] },
  marks: { type: Number, required: true, min: 0 },
  grade:{type:String,required:true},
  total: { type: Number, required: true, min: 1 }, // total marks
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Grade", GradeSchema);
