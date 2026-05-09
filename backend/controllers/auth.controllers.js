// ...existing imports...
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import genToken from "../config/token.js";

export const signUp = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const cleanUsername = (username || "").trim();
    const cleanEmail = (email || "").trim().toLowerCase();

    // pre-check (best-effort, DB still enforces uniqueness)
    const existing = await User.findOne({
      $or: [
        { username: { $regex: `^${cleanUsername}$`, $options: "i" } },
        { email: { $regex: `^${cleanEmail}$`, $options: "i" } }
      ]
    });
    if (existing) {
      if (existing.username && existing.username.toLowerCase() === cleanUsername.toLowerCase()) {
        return res.status(400).json({ success: false, message: "Username already exists" });
      }
      if (existing.email && existing.email.toLowerCase() === cleanEmail.toLowerCase()) {
        return res.status(400).json({ success: false, message: "Email already registered" });
      }
    }

    // create user
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username: cleanUsername, email: cleanEmail, password: hashed });
    await user.save();

    // set cookie and return
    const token = await genToken(user._id);
    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({ success: true, message: "User created successfully", user: { id: user._id, username: user.username, email: user.email } });
  } catch (err) {
    console.error("Signup error:", err);

    // Duplicate-key from DB (race condition or leftover duplicates)
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern || err.keyValue || {})[0] || "field";
      return res.status(400).json({ success: false, message: `This ${field} is already taken.` });
    }

    return res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
};

// ...existing code...
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = await genToken(user._id);
    res.cookie("access_token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({
      message: "Something went wrong. Please try again."
    });
  }
};

export const Logout = async (req, res) => {
  try {
    res.clearCookie("access_token");
    return res.status(200).json({
      message: "User logged out successfully"
    });
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({
      message: "Something went wrong. Please try again."
    });
  }
};