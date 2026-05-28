import mongoose from "mongoose";

const planLimits = {
  internal: { employeeLimit: 100000, payrollEnabled: true },
  trial: { employeeLimit: 25, payrollEnabled: true },
  pro: { employeeLimit: 100, payrollEnabled: true },
  pro_max: { employeeLimit: 1000, payrollEnabled: true }
};

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    industry: String,
    contactEmail: { type: String, required: true, lowercase: true, trim: true },
    accountType: { type: String, enum: ["internal", "client"], default: "client" },
    plan: { type: String, enum: ["internal", "trial", "pro", "pro_max"], default: "trial" },
    subscriptionStatus: { type: String, enum: ["free_internal", "trialing", "requested", "active", "expired", "cancelled", "rejected"], default: "trialing" },
    trialStartedAt: { type: Date, default: Date.now },
    trialEndsAt: { type: Date, required: true },
    subscriptionEndsAt: Date,
    licenseRequestedAt: Date,
    licenseApprovedAt: Date,
    licenseMonths: Number,
    licenseNotes: String,
    employeeLimit: { type: Number, default: planLimits.trial.employeeLimit },
    payrollEnabled: { type: Boolean, default: planLimits.trial.payrollEnabled }
  },
  { timestamps: true }
);

companySchema.virtual("isAccessActive").get(function isAccessActive() {
  const now = new Date();
  if (this.accountType === "internal" || this.subscriptionStatus === "free_internal") return true;
  if (this.subscriptionStatus === "active") return !this.subscriptionEndsAt || this.subscriptionEndsAt >= now;
  if (this.subscriptionStatus === "trialing") return this.trialEndsAt >= now;
  return false;
});

companySchema.methods.applyPlan = function applyPlan(plan) {
  const limits = planLimits[plan] || planLimits.trial;
  this.plan = plan;
  this.employeeLimit = limits.employeeLimit;
  this.payrollEnabled = limits.payrollEnabled;
  this.subscriptionStatus = plan === "trial" ? "trialing" : "active";
};

export default mongoose.model("Company", companySchema);
