import User from "../models/User.js";
import Company from "../models/Company.js";
import { ROLES } from "../config/roles.js";
import { signToken } from "../utils/token.js";

function serializeUser(user) {
  const plain = user.toObject();
  delete plain.password;
  return plain;
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).populate("company");

    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    res.json({ token: signToken(user), user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res) {
  res.json({ user: req.user });
}

function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function trialEndDate() {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return date;
}

export async function registerCompany(req, res, next) {
  try {
    const { companyName, industry, name, email, password, phone } = req.body;
    const slugBase = slugify(companyName);
    const slug = `${slugBase}-${Math.random().toString(36).slice(2, 7)}`;

    const company = await Company.create({
      name: companyName,
      slug,
      industry,
      contactEmail: email,
      accountType: "client",
      plan: "trial",
      subscriptionStatus: "trialing",
      trialEndsAt: trialEndDate()
    });

    const user = await User.create({
      company: company._id,
      employeeCode: "ADMIN-001",
      name,
      email,
      password,
      phone,
      role: ROLES.ADMIN,
      department: "Administration",
      position: "Company Admin",
      joiningDate: new Date()
    });

    await user.populate("company");
    res.status(201).json({ token: signToken(user), user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function registerEmployee(req, res, next) {
  try {
    const { companySlug, employeeCode, name, email, password, role = ROLES.EMPLOYEE, department, position } = req.body;
    const company = await Company.findOne({ slug: companySlug?.toLowerCase() });

    if (!company) {
      res.status(404);
      throw new Error("Company workspace not found");
    }

    const user = await User.create({
      company: company._id,
      employeeCode,
      name,
      email,
      password,
      role,
      department,
      position,
      joiningDate: new Date()
    });

    await user.populate("company");
    res.status(201).json({ token: signToken(user), user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}
