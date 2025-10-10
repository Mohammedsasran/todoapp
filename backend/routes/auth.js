import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import User from "../models/user.js";

dotenv.config();
const router = express.Router();
const SECRET = process.env.JWT_SECRET;

// Signup
router.post("/signup", async (req, res) => {
  console.log(req.body);
  try {
    const hashed = await bcrypt.hash(req.body.password, 10);
    console.log("aaa", hashed);

    const user = new User({
      username: req.body.username,
      email: req.body.email,
      password: hashed,
    });
    console.log("aaa1", user);

    await user.save();

    console.log("sadb saved");

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  console.log("aaa", req.body);

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    console.log("user", user);

    if (!user) return res.status(400).json({ message: "User not found" });
    console.log("qwe");
    
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("matc", isMatch);
    
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });
    console.log("asdasd");
    
    const token = jwt.sign({ id: user._id }, SECRET);
    console.log("token",token);
    
    res.json({ token });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
