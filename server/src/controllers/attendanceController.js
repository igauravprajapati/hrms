import Attendance from "../models/Attendance.js";
import { ROLES } from "../config/roles.js";

function dayStart(date = new Date()) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
}

export async function markAttendance(req, res, next) {
  try {
    const date = dayStart();
    const attendance = await Attendance.findOneAndUpdate(
      { employee: req.user._id, date },
      {
        $setOnInsert: { checkIn: new Date(), status: "present" },
        $set: { mode: req.body.mode || "office", note: req.body.note }
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(201).json({ attendance });
  } catch (error) {
    next(error);
  }
}

export async function checkout(req, res, next) {
  try {
    const attendance = await Attendance.findOneAndUpdate(
      { employee: req.user._id, date: dayStart() },
      { checkOut: new Date() },
      { new: true }
    );

    if (!attendance) {
      res.status(404);
      throw new Error("Please check in before checking out");
    }

    res.json({ attendance });
  } catch (error) {
    next(error);
  }
}

export async function listAttendance(req, res, next) {
  try {
    const query = req.user.role === ROLES.EMPLOYEE ? { employee: req.user._id } : {};
    const records = await Attendance.find(query).populate("employee", "name email department").sort({ date: -1 }).limit(200);
    res.json({ records: records.filter((record) => String(record.employee?._id || record.employee) === String(req.user._id) || req.user.role !== ROLES.EMPLOYEE) });
  } catch (error) {
    next(error);
  }
}
