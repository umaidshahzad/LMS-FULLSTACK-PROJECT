const mongoose=require("mongoose")
require("dotenv").config()
const DBconeect=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{console.log("DB Connection Successfull")})
    .catch((e)=>{
        console.log("Error in DB COnnection",e);
        process.exit(1);
    })

}
module.exports=DBconeect;