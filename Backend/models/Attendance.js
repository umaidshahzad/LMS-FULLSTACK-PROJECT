const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  student:{type:mongoose.Schema.Types.ObjectId,required:true,ref:"Student"},
  course:{type:mongoose.Schema.Types.ObjectId,required:true,ref:"Course"},
  date:{type: Date, default: Date.now },
  status:{type:String,enum:["Present","Absent"],required:true},
  
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
