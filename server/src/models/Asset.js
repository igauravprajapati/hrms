import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    category: { type: String, enum: ["laptop", "mobile", "accessory", "id_card", "software", "other"], default: "other" },
    serialNumber: String,
    assignedDate: Date,
    returnDate: Date,
    condition: { type: String, enum: ["new", "good", "fair", "repair_needed"], default: "good" },
    status: { type: String, enum: ["assigned", "available", "returned", "lost"], default: "assigned" }
  },
  { timestamps: true }
);

export default mongoose.model("Asset", assetSchema);
