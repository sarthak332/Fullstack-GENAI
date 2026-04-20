const mongoose=require("mongoose");

async function ConnectToDB(){
    try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("connected to Database")
    }
    catch(err){
        console.log("error")
    }
}
module.exports=ConnectToDB 
