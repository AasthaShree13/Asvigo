const foodModel = require('../models/foodModel');
const orderModel = require('../models/orderModel');
const userModel = require('../models/userModel');

//place order
const placeOrderController = async (req, res) => {
  try {
    const { cart, paymentMode } = req.body;
    if (!cart || !paymentMode) {
      return res.status(500).send({
        success: false,
        message: "please provide food cart and payment method",
      });
    }

    let sameResto;
    let total = 0;
    for (const id of cart) {
      const f = await foodModel.findById(id);
      if (!f) {
        return res.status(500).send({
          success: false,
          message: "food not found",
        });
      }
      if (sameResto && String(f.resturant) !== sameResto) {
        return res.status(500).send({
          success: false,
          message: "use foods from one restaurant only",
        });
      }
      sameResto = String(f.resturant);
      total += f.price;
    }
    total += 40;
    const newOrder = new orderModel({
      foods: cart,
      paymentMode,
      buyer: req.body.id,
      restaurant: sameResto,
      total,
    });
    await newOrder.save();
    res.status(200).send({
      success: true,
      message: "order placed",
      newOrder,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in place order API",
      error,
    });
  }
};

//get all orders
const getAllOrdersController = async (req, res) => {
  try {
    const orders = await orderModel.find().populate('buyer').populate('foods').populate('restaurant');
    if (!orders.length) {
      return res.status(404).send({
        success: false,
        message: "no orders found",
      });
    }
    res.status(200).send({
      success: true,
      orderCount: orders.length,
      orders,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get orders API",
      error,
    });
  }
}



//get all orders by restro (vendor only)
// const getAllRestroOrdersController = async (req, res) => {
//   try {
//     const restoId = req.vendorUser.restaurant;
//     const menuFoodIds = await foodModel.distinct("_id", {
//       resturant: restoId,
//     });
//     const orders = await orderModel.find({ foods: { $in: menuFoodIds } });
//     if (!orders.length) {
//       return res.status(404).send({
//         success: false,
//         message: "no orders found",
//       });
//     }
//     res.status(200).send({
//       success: true,
//       orderCount: orders.length,
//       orders,
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({
//       success: false,
//       message: "error in get all orders API",
//       error,
//     });
//   }
// };
const getAllRestroOrdersController = async (req, res) => {
  try {
    const restoId = req.vendorUser.restaurant;
    const orders = await orderModel.find({ restaurant: restoId }).populate("foods").populate("restaurant").populate("buyer");
    if (!orders.length) {
      return res.status(404).send({
        sucess: false,
        message: "no order found",
      });
    }
    return res.status(200).send({
      success: true,
      orders,
      orderCount: orders.length,
    })
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get all orders API",
      error,
    });
  }
};

//get all  new orders for vendor
const getNonPreparedOrderController = async (req, res) => {
  try {

    const orders = await orderModel
      .find({
        status: { $in: ["placed", "preparing"] },
        driver: { $exists: false }
      })
      .populate("buyer")
      .populate("restaurant")
      .populate("foods");

    if (!orders) {
      return res.status(404).send({
        success: false,
        message: "no new orders available"
      })
    }

    return res.status(200).send({
      success: true,
      orders
    });

  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error in driver orders API"
    });
  }
}

//get all orders by user
const getAllUserOrdersController = async (req, res) => {
  try {
    const userId = req.body.id;
    const orders = await orderModel.find({ buyer: userId }).populate("foods").populate("restaurant");
    if (!orders.length) {
      return res.status(404).send({
        sucess: false,
        message: "no order found",
      });
    }
    return res.status(200).send({
      success: true,
      orders,
      orderCount: orders.length,
    })
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in  get order by user Api"
    })
  }
};

const getNonAcceptedOrdersController = async (req, res) => {
  try {

    const orders = await orderModel
      .find({
        status: "prepared",
        driver: { $exists: false }
      })
      .populate("buyer")
      .populate("restaurant")
      .populate("foods");

    if (!orders) {
      return res.status(404).send({
        success: false,
        message: "no orders available for delivery"
      })
    }

    return res.status(200).send({
      success: true,
      orders
    });

  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error in driver orders API"
    });
  }
};

const getDriverOrdersController = async (req, res) => {
  try {
    const userId = req.body.id;
    const orders = await orderModel
      .find({
        driver: userId
      })
      .populate("buyer")
      .populate("restaurant")
      .populate("foods");

    if (!orders) {
      return res.status(404).send({
        success: false,
        message: "no orders available "
      })
    }

    return res.status(200).send({
      success: true,
      orders
    });

  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error in driver orders API"
    });
  }
};

const changeOrderStatusController = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;

    const user = await userModel.findById(req.body.id);

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }

    // Driver accepts order
    if (user.userType === "driver") {

      // if (order.status !== "prepared") {
      //   return res.status(400).send({
      //     success: false,
      //     message: "Only prepared orders can be accepted",
      //   });
      // }

      order.driver = req.body.id;
      order.status = status; // accepted

      await order.save();

      return res.status(200).send({
        success: true,
        message: "Order accepted successfully",
        order,
      });
    }

    // Vendor changes status
    order.status = status;

    await order.save();

    return res.status(200).send({
      success: true,
      message: "Status updated",
      order,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error in change status API",
    });
  }
};

//change order status
// const changeOrderStatusController = async (req, res) => {
//   try {
//     const orderId = req.params.id;
//     if (!orderId) {
//       return res.status(400).send({
//         success: false,
//         message: "please provide orderId in params",
//       });
//     }
//     const order = await orderModel
//       .findById(orderId)
//       .populate({ path: "foods", select: "resturant" });
//     if (!order) {
//       return res.status(404).send({
//         success: false,
//         message: "order not found",
//       });
//     }
//     const first = order.foods[0];
//     if (
//       !first ||
//       String(first.resturant) !== String(req.vendorUser.restaurant)
//     ) {
//       return res.status(403).send({
//         success: false,
//         message: "order is not for your restaurant",
//       });
//     }
//     const { status } = req.body;
//     const updatedOrder = await orderModel.findByIdAndUpdate(
//       orderId,
//       { status },
//       { new: true },
//     );
//     await updatedOrder.save();
//     res.status(200).send({
//       success: true,
//       message: "status updated",
//       updatedOrder,
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({
//       success: false,
//       message: "error in change order status API",
//       error,
//     });
//   }
// };

module.exports = {
  placeOrderController,
  getAllOrdersController,
  getAllRestroOrdersController,
  getAllUserOrdersController,
  getNonAcceptedOrdersController,
  getNonPreparedOrderController,
  getDriverOrdersController,
  changeOrderStatusController,
}