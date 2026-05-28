import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["casual", "sick", "earned", "unpaid", "work_from_home"], required: true },
    fromDate: { type: Date, required: true },
    toDate: { type: Date, required: true },
    days: { type: Number, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["pending", "approved", "rejected", "cancelled"], default: "pending" },
    approver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    approvalNote: String,
    decidedAt: Date
  },
  { timestamps: true }
);

export default mongoose.model("Leave", leaveSchema);
