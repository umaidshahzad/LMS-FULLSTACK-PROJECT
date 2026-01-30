const mongoose=require("mongoose")
const StudentSchema=new mongoose.Schema({
user:{type:mongoose.Schema.Types.ObjectId,required:true,ref:"User"},
name:{type:String,required:true},
roll_number:{type:Number,required:true,unique:true},
dept:{type:String,required:true},
createdBy:{type:mongoose.Schema.Types.ObjectId,ref:"User"}

})
module.exports=mongoose.model("Student",StudentSchema);