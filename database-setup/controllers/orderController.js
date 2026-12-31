const Order = require("../models/Order");

const addOrder = async (req, resp) => {
  try {
    const {
      user,
      customerName,
      phone,
      address,
      city,
      postalCode,
      products,
      totalPrice,
      paymentMethod
    } = req.body;

    const order = new Order({
      user,
      customerName,
      phone,
      address,
      city,
      postalCode,
      products,
      totalPrice,
      paymentMethod
    });

    await order.save();

    resp.status(201).json({
      message: "Order placed successfully",
      order: order
    });

  } catch (error) {
    console.log(error);

    resp.status(500).json({
      message: "Order could not be placed"
    });
  }
};


const getOrders = async (req, resp) => {
  try {

    const orders = await Order.find();

    resp.json(orders);

  } catch (error) {

    console.log(error);

    resp.status(500).json({
      message: "Orders could not be fetched"
    });

  }
};


const getUserOrders = async (req, resp) => {
  try {

    const userId = req.params.userId;

    console.log("USER ID FROM FRONTEND:", userId);

    const orders = await Order.find({
      user: userId
    });

    console.log("ORDERS FOUND:", orders);

    resp.json(orders);

  } catch (error) {

    console.log(error);

    resp.status(500).json({
      message: "User orders could not be fetched"
    });

  }
};


// UPDATE ORDER STATUS
const updateOrderStatus = async (req, resp) => {
  try {

    const orderId = req.params.id;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        status: status
      },
      { new: true }
    );

    resp.json({
      message: "Order status updated",
      order: order
    });

  } catch (error) {

    console.log(error);

    resp.status(500).json({
      message: "Order status could not be updated"
    });

  }
};


module.exports = {
  addOrder,
  getOrders,
  getUserOrders,
  updateOrderStatus
};