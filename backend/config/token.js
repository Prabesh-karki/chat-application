import jwt from "jsonwebtoken"
export const genToken=async(id)=>{
  try{
    const token=await jwt.sign({userId: id },process.env.JWT_SECRET,{expiresIn:"7d"})
    return token
  }catch(err){
    console.log("token error")
    console.log(err.message)
  }
}
export default genToken
