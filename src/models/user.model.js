const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"username is already taken"],
        required:true
    },
     email:{
        type:String,
        unique:[true,"email already exists"],
        required:true
    },
    password:{
        type:String,
        required:true
    }
})
const userModel=mongoose.model("users",userSchema)
module.axports=userModel