import express from "express";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { createOrder, getMyOrders } from "../controllers/orderController.js";

const router = express.Router();
router.use(authenticateUser);
router.get("/mine", getMyOrders);
router.post("/", createOrder);
export default router;
