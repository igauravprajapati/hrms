import { Router } from "express";
import { applyLeave, decideLeave, listLeaves } from "../controllers/leaveController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = Router();

router.use(protect, requireActiveSubscription);
router.route("/").get(listLeaves).post(applyLeave);
router.patch("/:id/decision", decideLeave);

export default router;
