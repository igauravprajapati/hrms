import Leave from "../models/Leave.js";
import User from "../models/User.js";
import { HR_ADMIN_ROLES, PEOPLE_MANAGEMENT_ROLES, ROLES } from "../config/roles.js";
import { sendLeaveApplicationMail } from "../services/mailService.js";
import { notifyRoles, notifyUsers } from "../services/notificationService.js";

function calculateDays(fromDate, toDate) {
  const from = new Date(fromDate);
  const to = new Date(toDate);
  return Math.max(1, Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1);
}

export async function applyLeave(req, res, next) {
  try {
    const leave = await Leave.create({
      employee: req.user._id,
      type: req.body.type,
      fromDate: req.body.fromDate,
      toDate: req.body.toDate,
      days: calculateDays(req.body.fromDate, req.body.toDate),
      reason: req.body.reason
    });

    const employee = await User.findById(req.user._id).populate("manager", "name email role");
    const hrs = await User.find({ company: req.company._id, role: { $in: HR_ADMIN_ROLES } }).select("name email role");

    await Promise.all([
      sendLeaveApplicationMail({ employee, manager: employee.manager, hrs, leave }),
      notifyRoles({
        company: req.company._id,
        title: "Leave approval pending",
        message: `${employee.name} applied for ${leave.days} day(s) of ${leave.type.replaceAll("_", " ")} leave.`,
        type: "leave",
        audienceRoles: [ROLES.MANAGER, ROLES.DELIVERY_HEAD, ROLES.HR, ROLES.ADMIN],
        actionUrl: "/leaves"
      }),
      notifyUsers({
        company: req.company._id,
        title: "Leave submitted",
        message: "Your leave request has been submitted for approval.",
        type: "leave",
        recipients: [req.user._id],
        actionUrl: "/leaves"
      })
    ]);

    res.status(201).json({ leave });
  } catch (error) {
    next(error);
  }
}

export async function listLeaves(req, res, next) {
  try {
    const companyUsers = await User.find({ company: req.company._id }).select("_id");
    const employeeIds = companyUsers.map((user) => user._id);
    const query = req.user.role === ROLES.EMPLOYEE ? { employee: req.user._id } : { employee: { $in: employeeIds } };
    const leaves = await Leave.find(query)
      .populate("employee", "name email department manager")
      .populate("approver", "name email role")
      .sort({ createdAt: -1 });

    res.json({ leaves });
  } catch (error) {
    next(error);
  }
}

export async function decideLeave(req, res, next) {
  try {
    if (!PEOPLE_MANAGEMENT_ROLES.includes(req.user.role)) {
      res.status(403);
      throw new Error("Only manager roles can approve or reject leaves");
    }

    const { status, approvalNote } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      res.status(400);
      throw new Error("Status must be approved or rejected");
    }

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status, approvalNote, approver: req.user._id, decidedAt: new Date() },
      { new: true, runValidators: true }
    ).populate("employee", "name email");

    if (!leave) {
      res.status(404);
      throw new Error("Leave request not found");
    }

    await notifyUsers({
      company: req.company._id,
      title: `Leave ${status}`,
      message: `Your leave request from ${leave.fromDate.toDateString()} to ${leave.toDate.toDateString()} was ${status}.`,
      type: "leave",
      recipients: [leave.employee._id],
      actionUrl: "/leaves"
    });

    res.json({ leave });
  } catch (error) {
    next(error);
  }
}
