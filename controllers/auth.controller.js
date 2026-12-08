import generateToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
export const signUp=async(req,res)=>{
    try {
        const {firstname,lastname,email,password,username}=req.body;
        let existUser=await User.findOne({email});
        if(existUser){
            return res.status(400).json({message:"User already exists."})
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=await User.create({
            firstname,
            lastname,
            username,
            password:hashedPassword,
            email
        });
        let token;
        try{
            token=generateToken(User._id);
        }catch(e){
            console.log(e)
        }
       
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENVIRONMENT=="production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })
        return res.status(201).json({user:{
            firstname,
            lastname,
            username,
            email
        }});
        

    } catch (error) {
        console.log("signup error: ",error)
        return res.status(500).json({message:"Internal server error"})
    }
}