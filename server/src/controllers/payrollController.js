import Payroll from "../models/Payroll.js";
import Attendance from "../models/Attendance.js";
import User from "../models/User.js";
import { HR_ADMIN_ROLES, ROLES } from "../config/roles.js";

export async function listPayroll(req, res, next) {
  try {
    const companyUsers = await User.find({ company: req.company._id }).select("_id");
    const query = req.user.role === ROLES.EMPLOYEE ? { employee: req.user._id } : { employee: { $in: companyUsers.map((user) => user._id) } };
    const payroll = await Payroll.find(query).populate("employee", "name email department").sort({ year: -1, month: -1 });
    res.json({ payroll });
  } catch (error) {
    next(error);
  }
}

export async function createPayroll(req, res, next) {
  try {
    if (![ROLES.MANAGER, ...HR_ADMIN_ROLES].includes(req.user.role)) {
      res.status(403);
      throw new Error("Only managers, HR, and admin can process payroll");
    }

    const payroll = await Payroll.create(req.body);
    res.status(201).json({ payroll });
  } catch (error) {
    next(error);
  }
}

export async function previewPayroll(req, res, next) {
  try {
    if (![ROLES.MANAGER, ...HR_ADMIN_ROLES].includes(req.user.role)) {
      res.status(403);
      throw new Error("Only managers, HR, and admin can preview payroll");
    }

    const { employeeId, month, year, monthlySalary } = req.body;
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59, 999);
    const workingDays = end.getDate();
    const perDay = Number(monthlySalary) / workingDays;
    const records = await Attendance.find({ employee: employeeId, date: { $gte: start, $lte: end } });

    const presentDays = records.reduce((total, record) => {
      if (record.status === "half_day") return total + 0.5;
      if (record.status === "present" || record.status === "late") return total + 1;
      return total;
    }, 0);
    const absentDays = Math.max(0, workingDays - presentDays);
    const deductions = Math.round(absentDays * perDay);
    const netPay = Math.max(0, Math.round(Number(monthlySalary) - deductions));

    res.json({ preview: { workingDays, presentDays, absentDays, gross: Number(monthlySalary), deductions, netPay } });
  } catch (error) {
    next(error);
  }
}
