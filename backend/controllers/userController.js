import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ users, count: users.length });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    if (req.user.role !== "admin" && req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: "You can only view your own profile" });
    }
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === "admin";
    if (!isAdmin && req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: "You can only update your own profile" });
    }

    const updates = {};
    if (req.body.fullName?.trim()) updates.fullName = req.body.fullName.trim();
    if (req.body.email?.trim()) updates.email = req.body.email.toLowerCase().trim();
    if (isAdmin && ["admin", "user"].includes(req.body.role)) updates.role = req.body.role;

    if (req.body.password) {
      if (req.body.password.length < 8) return res.status(400).json({ message: "Password must be at least 8 characters" });
      updates.password = await bcrypt.hash(req.body.password, 12);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: "Administrators cannot delete their own account" });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
};
