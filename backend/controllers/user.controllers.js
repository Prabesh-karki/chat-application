
import User from "../models/user.model.js";
import uploadOnCloudinary from "../config/cloudinary.js";

export const getcurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (err) {
    console.error("Error in getcurrentUser:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfile=async(req,res)=>{
  try{
    let {name}=req.body;
    let image;
    if(req.file){
      image= await uploadOnCloudinary(req.file.path);
    }
let user=await User.findById(req.user);
if(!user){
  return res.status(404).json({message:"User not found"});
}else{
  name&&(user.name=name);
  image&&(user.image=image);
  await user.save();
  return res.status(200).json({message:"Profile updated successfully",user});
}
  }catch(err){
        console.error("Error updating profile:", err);
    return res.status(500).json({message:"Error updating profile", error: err.message});
  }
}

export const getOtherUsers=async(req,res)=>{
  try{
    let users=await User.find({
      _id:{$ne:req.user}
    }).select("-password");
    return res.status(200).json({ users });
  } catch(error) {
    console.error("Error getting other users:", error);
    return res.status(500).json({message:`get other users error ${error.message}`});
  }
}