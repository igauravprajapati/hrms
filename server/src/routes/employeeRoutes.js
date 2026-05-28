import { Router } from "express";
import { createEmployee, getEmployee, listEmployees, updateEmployee } from "../controllers/employeeController.js";
import { protect } from "../middleware/authMiddleware.js";
import { requireActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = Router();

router.use(protect, requireActiveSubscription);
router.route("/").get(listEmployees).post(createEmployee);
router.route("/:id").get(getEmployee).patch(updateEmployee);

export default router;
