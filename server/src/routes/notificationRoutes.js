import { Router } from "express";
import { listNotifications, markNotificationRead } from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = Router();

router.use(protect, requireActiveSubscription);
router.get("/", listNotifications);
router.patch("/:id/read", markNotificationRead);

export default router;
