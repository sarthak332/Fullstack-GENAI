const userModel=require("../models/user.model");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
/**
 * @route registerUserController
 * @description Register a new user
 * @access Public
 */
async function registerUserController(req,res){
  const{username,email,password}=req.body
  if(!username || !email || !password){
    return res.status(400).json({
        message:"Please provide username,email,password"
    })
  }
  const isuseralreadyexists=await userModel.findOne({
    $or:[{email},{username}]
  })
    if(isuseralreadyexists){
        return res.status(400).json({
        message:"user already exists"
        })
    }
  const hash=await bcrypt.hash(password,10)
  const user=await userModel.create({
    username,
    email,
    password:hash
  })
  const token=jwt.sign(
    {id:user._id,username:user.username},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
  )
  res.cookie("token",token)
  res.status(201).json({
    message:"User registered successfully",
    user:{
        id:user._id,
        username:user.username,
        email:user.email
    }
  })
}
/**
 * @route loginUserController
 * @description Login a new user
 * @access Public
 */
async function loginUserController(req,res){
    const { email, password}=req.body
    const user=await userModel.findOne({email})
    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);
    if(!isPasswordValid){
     return res.status(400).json({
        message:"Invalid email or password"
     })
    }
    const token=jwt.sign(
    {id:user._id,username:user.username},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
  )
  res.cookie("token",token);
  res.status(200).json({
    message:"user loggedin succeessfully",
    user:{
        id:user._id,
        username:user.username,
        email:user.email
    }
  })
}
/**
 * @route logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access Public
 */
async function logoutUserController(req,res){
    const token=req.cookies.token
    if(token){
      await tokenBlacklistModel.create({token})
    }
    res.clearCookie("token")
    res.status(200).json({
      message:"User logged out succesfully"
    })
}
/**
 * @route getMeController
 * @description get the current logged in details
 * @access Private
 */
async function getMeController(req,res){
   const user=await userModel.findById(req.user.id)
   res.status(200).json({
        message:"user details fetched succesfully",
        user:{
        id:user._id,
        username:user.username,
        email:user.email
    }
   })
}

module.exports={
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}