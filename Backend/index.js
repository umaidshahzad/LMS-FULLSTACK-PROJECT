const express=require("express");
const cors=require("cors");
const app=express();
const cookie_parser=require("cookie-parser");
const path=require("path");
require("dotenv").config();
PORT=process.env.PORT || 5000;
const routes=require("./routes/routes");
const DBconeect=require("./config/DBconnect")
app.use(express.json());
app.use(cookie_parser());
DBconeect();
app.use(cors({
  // origin: "http://localhost:5173", // our React app
  origin:true,
  credentials: true // allow cookies
}));
app.use("/api/v1/",routes);
app.use(express.static(path.join(__dirname,"../Frontend/dist")));
app.get("*",(req,res)=>{
  res.sendFile(path.join(__dirname,"../Frontend/dist","index.html"));
  
})
app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
})