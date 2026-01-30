const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
name:{type:String,required:true},
email:{type:String,required:true},
password:{type:String,required:true},
dept:{type:String},
role:{type:String,required:true,enum:["Admin","Student","Instructor"],default:"Student"},

})
module.exports=mongoose.model("User",userSchema);