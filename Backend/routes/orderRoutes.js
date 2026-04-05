import express from "express";
import {
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
  deleteOrder
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.get("/user/:username", getUserOrders);
router.put("/:id", updateOrderStatus);
router.delete("/:id", deleteOrder);

export default router;