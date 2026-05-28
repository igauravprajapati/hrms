import { Router } from "express";
import { createPayroll, listPayroll, previewPayroll } from "../controllers/payrollController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = Router();

router.use(protect, requireActiveSubscription);
router.route("/").get(listPayroll).post(createPayroll);
router.post("/preview", previewPayroll);

export default router;
