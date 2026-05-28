import { Router } from "express";
import { createDocument, listDocuments } from "../controllers/documentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = Router();

router.use(protect, requireActiveSubscription);
router.route("/").get(listDocuments).post(createDocument);

export default router;
