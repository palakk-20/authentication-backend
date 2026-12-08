import mongoose from "mongoose";
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Db connected");
    }catch(e){
        console.log("Db error ",e);
    }
}

export default connectDB;