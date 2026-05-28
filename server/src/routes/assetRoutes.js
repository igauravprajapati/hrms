import { Router } from "express";
import { createAsset, listAssets } from "../controllers/assetController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = Router();

router.use(protect, requireActiveSubscription);
router.route("/").get(listAssets).post(createAsset);

export default router;
