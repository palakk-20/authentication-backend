import express from "express";
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
dotenv.config();

let app=express();
let port=process.env.PORT||5000;

app.use(express.json())
app.use("/api",authRouter);
app.use(cookieParser);

app.listen(port,()=>{
    connectDB();
    console.log(`Server started at port ${port}`)
})