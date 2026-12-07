import "dotenv/config";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const run = async () => {
  try {
    await connectDB();
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD");
    if (ADMIN_PASSWORD.length < 8) throw new Error("ADMIN_PASSWORD must be at least 8 characters");

    const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase().trim() });
    if (existing) {
      existing.role = "admin";
      await existing.save();
      console.log("Existing account promoted to admin:", existing.email);
    } else {
      await User.create({ fullName: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "admin" });
      console.log("Admin account created:", ADMIN_EMAIL);
    }
  } finally {
    process.exit();
  }
};
run();
