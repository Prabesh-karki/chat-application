import mongoose from "mongoose";
import authRouter from "./routes/auth.routes.js"; 
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import userRouter from "./routes/user.routes.js"; // Assuming userRouter is defined in user.routes.js
import cookieParser from "cookie-parser";

dotenv.config();

const port = process.env.PORT || 8000;

const app = express();


app.use(express.json()); // Add middleware to parse JSON
app.use(cors({
  origin: "http://localhost:5173", // Frontend URL
  credentials: true, // Allow cookies
}));
app.use(express.json()); // Middleware to parse JSON bodies
app.use(cookieParser());
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter); // Assuming userRouter is defined in user.routes.js

app.listen(port, async () => {
  try{
  await connectDB();
  console.log("server started");
  }
  catch(err){
    console.error("failed to connect:",err.message);
    process.exit(1);
  }
});
