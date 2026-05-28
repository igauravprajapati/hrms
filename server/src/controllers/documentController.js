import Document from "../models/Document.js";
import User from "../models/User.js";
import { HR_ADMIN_ROLES, ROLES } from "../config/roles.js";

export async function listDocuments(req, res, next) {
  try {
    const companyUsers = await User.find({ company: req.company._id }).select("_id");
    const query = req.user.role === ROLES.EMPLOYEE ? { employee: req.user._id } : { employee: { $in: companyUsers.map((user) => user._id) } };
    const documents = await Document.find(query)
      .populate("employee", "name email department")
      .populate("uploadedBy", "name email role")
      .sort({ createdAt: -1 });
    res.json({ documents });
  } catch (error) {
    next(error);
  }
}

export async function createDocument(req, res, next) {
  try {
    if (!HR_ADMIN_ROLES.includes(req.user.role)) {
      res.status(403);
      throw new Error("Only HR and admin can upload employee documents");
    }

    const document = await Document.create({ ...req.body, uploadedBy: req.user._id });
    res.status(201).json({ document });
  } catch (error) {
    next(error);
  }
}
