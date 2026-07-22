const express = require('express');
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const vendorMiddleware = require("../middleware/vendorMiddleware");
const { placeOrderController,
  getAllOrdersController,
  changeOrderStatusController,
  getAllRestroOrdersController,
  getAllUserOrdersController,
  getNonPreparedOrderController,
  getNonAcceptedOrdersController,
  getDriverOrdersController
} = require('../controllers/orderController');
const adminMiddleware = require('../middleware/adminMiddleware');

//place order
router.post("/placeOrder", authMiddleware, placeOrderController);

//get all orders 
router.get("/getAll", authMiddleware, getAllOrdersController);

//get all new orders for vendor
router.get("/getNewvendorOrders", authMiddleware, vendorMiddleware, getNonPreparedOrderController);

//get all orders (vendor only)
router.get("/getAllRestroOrders", authMiddleware, vendorMiddleware, getAllRestroOrdersController);

//get all new orders for driver
router.get("/getNewDriverrOrders", authMiddleware, getNonAcceptedOrdersController);

//get all orders (driver only)
router.get("/getDriverOrders", authMiddleware, getDriverOrdersController);

//get all order by user
router.get('/userOrders', authMiddleware, getAllUserOrdersController);

//change order status (vendor only)
router.put(
  "/changeOrderStatus/:id",
  authMiddleware,
  changeOrderStatusController,
);


module.exports = router;
