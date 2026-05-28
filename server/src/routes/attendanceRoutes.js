import { Router } from "express";
import { checkout, listAttendance, markAttendance } from "../controllers/attendanceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = Router();

router.use(protect, requireActiveSubscription);
router.get("/", listAttendance);
router.post("/check-in", markAttendance);
router.patch("/check-out", checkout);

export default router;
