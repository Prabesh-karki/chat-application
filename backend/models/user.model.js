import mongoose from "mongoose";
// ...existing code...
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  password: { type: String, required: true },
    name: { type: String, default: "" },      
  image: { type: String, default: "" }, 

}, { timestamps: true });

// ensure indexes at schema level
userSchema.index({ username: 1 }, { unique: true });
userSchema.index({ email: 1 }, { unique: true });

export default mongoose.model("User", userSchema);