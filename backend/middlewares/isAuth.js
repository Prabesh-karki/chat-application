import jwt from "jsonwebtoken";
const isAuth=async(req,res,next)=>{
  try{
    let token=req.cookies.access_token;
    if(!token){
      return res.status(401).json({message:"Unauthorized access"});
    }
    let verifytoken=await jwt.verify(token,process.env.JWT_SECRET);
    console.log("Decoded Token:", verifytoken);
    req.user=verifytoken.userId;
    next();
  }catch(err){
    console.error("Error in isAuth middleware:", err);
    return res.status(500).json({message:"Internal server error"});
  }
}

export default isAuth