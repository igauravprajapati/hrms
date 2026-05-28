import Asset from "../models/Asset.js";
import { HR_ADMIN_ROLES, ROLES } from "../config/roles.js";
import { notifyUsers } from "../services/notificationService.js";

export async function listAssets(req, res, next) {
  try {
    const companyUsers = await import("../models/User.js").then(({ default: User }) => User.find({ company: req.company._id }).select("_id"));
    const query = req.user.role === ROLES.EMPLOYEE ? { employee: req.user._id } : { employee: { $in: companyUsers.map((user) => user._id) } };
    const assets = await Asset.find(query).populate("employee", "name email department").sort({ createdAt: -1 });
    res.json({ assets });
  } catch (error) {
    next(error);
  }
}

export async function createAsset(req, res, next) {
  try {
    if (!HR_ADMIN_ROLES.includes(req.user.role)) {
      res.status(403);
      throw new Error("Only HR and admin can assign assets");
    }

    const asset = await Asset.create(req.body);
    if (asset.employee) {
      await notifyUsers({
        company: req.company._id,
        title: "Asset assigned",
        message: `${asset.name} has been assigned to you.`,
        type: "asset",
        recipients: [asset.employee],
        actionUrl: "/assets"
      });
    }
    res.status(201).json({ asset });
  } catch (error) {
    next(error);
  }
}
