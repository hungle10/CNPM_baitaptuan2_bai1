import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/userModel";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const DEFAULT_ADMIN_EMAIL = process.env.MIGRATE_ADMIN_EMAIL || "admin@local";
const DEFAULT_ADMIN_PASSWORD = process.env.MIGRATE_ADMIN_PASSWORD || "admin123";

async function run() {
  if (!MONGO_URI) {
    console.error("MONGO_URI is not defined in .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for migration");

    // ensure indexes
    await User.init();

    const existing = await User.findOne({ email: DEFAULT_ADMIN_EMAIL }).lean();
    if (existing) {
      console.log("Default admin already exists:", existing.email);
    } else {
      const salt = bcrypt.genSaltSync(10);
      const hashed = bcrypt.hashSync(DEFAULT_ADMIN_PASSWORD, salt);
      const admin = await User.create({
        email: DEFAULT_ADMIN_EMAIL,
        password: hashed,
        firstName: "System",
        lastName: "Admin",
        address: "Local",
        phonenumber: "0000000000",
        gender: true,
        roleId: "1",
      });
      console.log("Admin created:", admin.email);
    }

    console.log("Migration finished");
  } catch (err) {
    console.error("Migration error:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
