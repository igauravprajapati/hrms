import mongoose from "mongoose";
import { ALL_ROLES } from "../config/roles.js";

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    message: { type: String, required: true },
    type: { type: String, enum: ["joining", "birthday", "leave", "payroll", "asset", "general"], default: "general" },
    audienceRoles: [{ type: String, enum: ALL_ROLES }],
    recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    actionUrl: String
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
