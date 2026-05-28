import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { ROLES } from "../config/roles.js";
import Asset from "../models/Asset.js";
import Attendance from "../models/Attendance.js";
import Company from "../models/Company.js";
import Document from "../models/Document.js";
import Leave from "../models/Leave.js";
import Notification from "../models/Notification.js";
import Payroll from "../models/Payroll.js";
import User from "../models/User.js";

const password = "Password@123";

async function seed() {
  await connectDB();
  await Promise.all([
    Asset.deleteMany({}),
    Attendance.deleteMany({}),
    Document.deleteMany({}),
    Leave.deleteMany({}),
    Notification.deleteMany({}),
    Payroll.deleteMany({}),
    User.deleteMany({}),
    Company.deleteMany({})
  ]);

  const trialEndsAt = new Date();
  trialEndsAt.setDate(trialEndsAt.getDate() + 7);
  const company = await Company.create({
    name: "SYSDALDYN Consultancy Pvt. Ltd.",
    slug: "systeldian-internal",
    industry: "IT Services",
    contactEmail: "admin@systeldian.in",
    accountType: "internal",
    plan: "internal",
    subscriptionStatus: "free_internal",
    employeeLimit: 100000,
    trialEndsAt
  });

  const [admin, hr, delivery, manager, employee] = await User.create([
    {
      company: company._id,
      employeeCode: "SYS-001",
      name: "Aarav Mehta",
      email: "admin@systeldian.in",
      password,
      role: ROLES.ADMIN,
      department: "Leadership",
      position: "System Admin",
      location: "Noida",
      joiningDate: new Date("2021-01-05"),
      birthday: new Date("1990-06-12")
    },
    {
      company: company._id,
      employeeCode: "SYS-002",
      name: "Riya Sharma",
      email: "hr@systeldian.in",
      password,
      role: ROLES.HR,
      department: "People Ops",
      position: "HR Manager",
      location: "Noida",
      joiningDate: new Date("2021-03-15"),
      birthday: new Date("1992-05-30")
    },
    {
      company: company._id,
      employeeCode: "SYS-003",
      name: "Kabir Anand",
      email: "delivery@systeldian.in",
      password,
      role: ROLES.DELIVERY_HEAD,
      department: "Delivery",
      position: "Delivery Head",
      location: "Gurugram",
      joiningDate: new Date("2020-08-10"),
      birthday: new Date("1988-05-18")
    },
    {
      company: company._id,
      employeeCode: "SYS-004",
      name: "Nisha Rao",
      email: "manager@systeldian.in",
      password,
      role: ROLES.MANAGER,
      department: "Engineering",
      position: "Project Manager",
      location: "Noida",
      joiningDate: new Date("2022-04-01"),
      birthday: new Date("1991-09-05")
    },
    {
      company: company._id,
      employeeCode: "SYS-005",
      name: "Ashis Kumar",
      email: "asis@systeldian.in",
      password,
      role: ROLES.EMPLOYEE,
      department: "Engineering",
      position: "React Developer",
      location: "Noida",
      joiningDate: new Date("2026-05-20"),
      birthday: new Date("1997-05-28"),
      skills: [
        { name: "React", level: "advanced" },
        { name: "Node.js", level: "intermediate" },
        { name: "MongoDB", level: "intermediate" }
      ]
    }
  ]);

  manager.deliveryHead = delivery._id;
  employee.manager = manager._id;
  employee.deliveryHead = delivery._id;
  await Promise.all([manager.save(), employee.save()]);

  await Promise.all([
    Asset.create({
      employee: employee._id,
      name: "MacBook Pro 14",
      category: "laptop",
      serialNumber: "MBP-SYS-005",
      assignedDate: new Date("2026-05-20")
    }),
    Payroll.create({
      employee: employee._id,
      month: 5,
      year: 2026,
      basic: 55000,
      hra: 22000,
      allowances: 8000,
      deductions: 3500,
      netPay: 81500,
      status: "processed",
      payslipUrl: "https://example.com/payslips/sys-005-may-2026.pdf"
    }),
    Document.create({
      employee: employee._id,
      title: "Appointment Letter",
      type: "appointment_letter",
      fileUrl: "https://example.com/documents/appointment-sys-005.pdf",
      uploadedBy: hr._id
    }),
    Leave.create({
      employee: employee._id,
      type: "casual",
      fromDate: new Date("2026-06-03"),
      toDate: new Date("2026-06-04"),
      days: 2,
      reason: "Family function",
      status: "pending"
    }),
    Notification.create({
      company: company._id,
      title: "New team member",
      message: "Ashis Kumar has joined SYSDALDYN as React Developer.",
      type: "joining",
      audienceRoles: Object.values(ROLES),
      actionUrl: `/employees/${employee._id}`
    }),
    Notification.create({
      company: company._id,
      title: "Birthday reminder",
      message: "Ashis Kumar has a birthday today. Plan a wish from the team.",
      type: "birthday",
      audienceRoles: Object.values(ROLES)
    })
  ]);

  console.log("Seed complete");
  console.log("Demo password:", password);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
