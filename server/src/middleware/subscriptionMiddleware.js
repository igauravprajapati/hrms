export function requireActiveSubscription(req, res, next) {
  const company = req.company || req.user?.company;
  const now = new Date();
  const isInternal = company?.accountType === "internal" || company?.subscriptionStatus === "free_internal";
  const hasActivePaidPlan = company?.subscriptionStatus === "active" && (!company.subscriptionEndsAt || company.subscriptionEndsAt >= now);
  const hasActiveTrial = company?.subscriptionStatus === "trialing" && company.trialEndsAt >= now;

  if (!isInternal && !hasActivePaidPlan && !hasActiveTrial) {
    res.status(402);
    return next(new Error("Your 7-day trial has expired. Please upgrade your subscription to continue."));
  }

  next();
}
