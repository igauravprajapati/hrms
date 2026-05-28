import User from "../models/User.js";
import { ALL_ROLES, HR_ADMIN_ROLES, ROLES } from "../config/roles.js";
import { notifyAll } from "../services/notificationService.js";

export async function listEmployees(req, res, next) {
  try {
    const query = req.user.role === ROLES.EMPLOYEE ? { _id: req.user._id, company: req.company._id } : { company: req.company._id };
    const employees = await User.find(query)
      .select("-password")
      .populate("manager", "name email role")
      .populate("deliveryHead", "name email role")
      .sort({ createdAt: -1 });

    res.json({ employees });
  } catch (error) {
    next(error);
  }
}

export async function getEmployee(req, res, next) {
  try {
    const employee = await User.findOne({ _id: req.params.id, company: req.company._id }).select("-password");
    if (!employee) {
      res.status(404);
      throw new Error("Employee not found");
    }

    const canView = String(employee._id) === String(req.user._id) || req.user.role !== ROLES.EMPLOYEE;
    if (!canView) {
      res.status(403);
      throw new Error("You can only view your own profile");
    }

    res.json({ employee });
  } catch (error) {
    next(error);
  }
}

export async function createEmployee(req, res, next) {
  try {
    if (![ROLES.MANAGER, ...HR_ADMIN_ROLES].includes(req.user.role)) {
      res.status(403);
      throw new Error("Only managers, HR, and admins can onboard employees");
    }

    const payload = {
      ...req.body,
      company: req.company._id,
      role: ALL_ROLES.includes(req.body.role) ? req.body.role : ROLES.EMPLOYEE,
      password: req.body.password || "Password@123"
    };
    const employee = await User.create(payload);

    await notifyAll({
      company: req.company._id,
      title: "New team member",
      message: `${employee.name} has joined SysTelin as ${employee.position || "a team member"}.`,
      type: "joining",
      actionUrl: `/employees/${employee._id}`
    });

    res.status(201).json({ employee });
  } catch (error) {
    next(error);
  }
}

export async function updateEmployee(req, res, next) {
  try {
    const allowedSelfFields = ["phone", "address", "emergencyContact", "skills"];
    const isSelf = String(req.params.id) === String(req.user._id);
    const canManage = req.user.role !== ROLES.EMPLOYEE;

    if (!isSelf && !canManage) {
      res.status(403);
      throw new Error("You can only update your own profile");
    }

    const updates = canManage ? req.body : Object.fromEntries(Object.entries(req.body).filter(([key]) => allowedSelfFields.includes(key)));
    const employee = await User.findOneAndUpdate({ _id: req.params.id, company: req.company._id }, updates, { new: true, runValidators: true }).select("-password");

    if (!employee) {
      res.status(404);
      throw new Error("Employee not found");
    }

    res.json({ employee });
  } catch (error) {
    next(error);
  }
}
