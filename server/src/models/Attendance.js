import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    checkIn: Date,
    checkOut: Date,
    mode: { type: String, enum: ["office", "remote", "hybrid"], default: "office" },
    status: { type: String, enum: ["present", "late", "half_day", "absent"], default: "present" },
    note: String
  },
  { timestamps: true }
);

attendanceSchema.index({ employee: 1, date: 1 }, { unique: true });

export default mongoose.model("Attendance", attendanceSchema);
