import { v2 as cloudinary } from 'cloudinary';
import fs from "fs";

const uploadOnCloudinary = async(file) => {
  cloudinary.config({ 
    cloud_name: process.env.CLOUD_NAME, 
    api_key: process.env.API_KEY, 
    api_secret: process.env.API_SECRET,
  });
  try {
    const result = await cloudinary.uploader.upload(file);
    if (fs.existsSync(file)) fs.unlinkSync(file); // Only delete if exists
    return result.secure_url;
  } catch (err) {
    console.log("Error uploading to Cloudinary:", err);
    if (fs.existsSync(file)) fs.unlinkSync(file); // Clean up if error
    throw err; // propagate error to controller
  }
};

export default uploadOnCloudinary;