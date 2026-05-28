import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { ALL_ROLES, ROLES } from "../config/roles.js";

const skillSchema = new mongoose.Schema(
  {
    name: String,
    level: { type: String, enum: ["beginner", "intermediate", "advanced", "expert"], default: "intermediate" }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    employeeCode: { type: String, required: true, trim: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8 },
    role: { type: String, enum: ALL_ROLES, default: ROLES.EMPLOYEE },
    department: String,
    position: String,
    phone: String,
    location: String,
    joiningDate: Date,
    birthday: Date,
    manager: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    deliveryHead: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    employmentStatus: { type: String, enum: ["active", "probation", "notice", "inactive"], default: "active" },
    skills: [skillSchema],
    address: String,
    emergencyContact: {
      name: String,
      relation: String,
      phone: String
    }
  },
  { timestamps: true }
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.index({ company: 1, employeeCode: 1 }, { unique: true });

export default mongoose.model("User", userSchema);
