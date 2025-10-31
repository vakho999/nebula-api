import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";

const generateTokens = (user) => {
  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return { accessToken, refreshToken, expiresIn: 3600 };
};

export const signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({
        success: false,
        error: { code: "VALIDATION_ERROR", message: "Email already exists" }
      });

    const user = await User.create({ fullName, email, password });
    const tokens = generateTokens(user);

    res.status(201).json({ success: true, data: { user, tokens } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res
        .status(401)
        .json({ success: false, error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password" } });

    const tokens = generateTokens(user);
    res.json({ success: true, data: { user, tokens } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const me = async (req, res) => {
  res.json({ success: true, data: req.user });
};
