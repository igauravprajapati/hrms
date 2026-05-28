import { Router } from "express";
import { approveCompanyLicense, listCompanies, rejectCompanyLicense, requestLicense } from "../controllers/companyController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.post("/license-request", requestLicense);
router.get("/", listCompanies);
router.patch("/:id/approve-license", approveCompanyLicense);
router.patch("/:id/reject-license", rejectCompanyLicense);

export default router;
