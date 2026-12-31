const express = require("express");
const router = express.Router();

const {
  addOrder,
  getOrders,
  getUserOrders,
  updateOrderStatus
} = require("../controllers/orderController");

router.post("/add", addOrder);

router.get("/fetch", getOrders);

router.get("/user/:userId", getUserOrders);

router.put("/status/:id", updateOrderStatus);

module.exports = router;