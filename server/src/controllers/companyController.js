import Company from "../models/Company.js";
import { ROLES } from "../config/roles.js";

function requireInternalAdmin(req) {
  return req.user.role === ROLES.ADMIN && (req.company?.accountType === "internal" || req.company?.subscriptionStatus === "free_internal");
}

function addMonths(months) {
  const date = new Date();
  date.setMonth(date.getMonth() + Number(months));
  return date;
}

export async function requestLicense(req, res, next) {
  try {
    const company = await Company.findByIdAndUpdate(
      req.company._id,
      {
        subscriptionStatus: "requested",
        licenseRequestedAt: new Date(),
        licenseMonths: req.body.months,
        licenseNotes: req.body.notes || "Client requested paid HRMS license."
      },
      { new: true, runValidators: true }
    );
    res.json({ company });
  } catch (error) {
    next(error);
  }
}

export async function listCompanies(req, res, next) {
  try {
    if (!requireInternalAdmin(req)) {
      res.status(403);
      throw new Error("Only internal system admins can manage client licenses");
    }

    const companies = await Company.find({ accountType: "client" }).sort({ updatedAt: -1 });
    res.json({ companies });
  } catch (error) {
    next(error);
  }
}

export async function approveCompanyLicense(req, res, next) {
  try {
    if (!requireInternalAdmin(req)) {
      res.status(403);
      throw new Error("Only internal system admins can approve client licenses");
    }

    const { plan = "pro", months = 1, notes } = req.body;
    const company = await Company.findById(req.params.id);
    if (!company) {
      res.status(404);
      throw new Error("Company not found");
    }

    company.applyPlan(plan);
    company.licenseMonths = months;
    company.licenseApprovedAt = new Date();
    company.subscriptionEndsAt = addMonths(months);
    company.licenseNotes = notes || `Approved ${plan} for ${months} month(s).`;
    await company.save();

    res.json({ company });
  } catch (error) {
    next(error);
  }
}

export async function rejectCompanyLicense(req, res, next) {
  try {
    if (!requireInternalAdmin(req)) {
      res.status(403);
      throw new Error("Only internal system admins can reject client licenses");
    }

    const company = await Company.findByIdAndUpdate(
      req.params.id,
      { subscriptionStatus: "rejected", licenseNotes: req.body.notes || "License request rejected." },
      { new: true }
    );

    if (!company) {
      res.status(404);
      throw new Error("Company not found");
    }

    res.json({ company });
  } catch (error) {
    next(error);
  }
}
