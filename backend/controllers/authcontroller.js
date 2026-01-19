import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/usermodel.js";

export const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phonenumber,
      BadgeId,
      Department,
      role
    } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const userData = {
      name,
      email,
      password: hashedPassword,
      phonenumber,
      role,
    };

    if (role === "Police" || role === "Official") {
      if (!BadgeId || !Department) {
        return res.status(400).json({
          message: "BadgeId and Department are required for Police/Official users"
        });
      }
      userData.BadgeId = BadgeId;
      userData.Department = Department;
    }

    await User.create(userData);

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
