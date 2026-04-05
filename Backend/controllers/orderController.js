import Order from "../models/Order.js";


// =======================
// 1. CREATE ORDER
// =======================
export const createOrder = async (req, res) => {
  try {
    const { user, phone, address, paymentMethod, items, total } = req.body;

    const order = new Order({
      user,
      phone,
      address,
      paymentMethod,
      items,
      total
    });

    const savedOrder = await order.save();

    res.status(201).json(savedOrder);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// =======================
// 2. GET ALL ORDERS
// =======================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// =======================
// 3. GET USER ORDERS (optional use)
// =======================
export const getUserOrders = async (req, res) => {
  try {
    const { username } = req.params;

    const orders = await Order.find({ user: username }).sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// =======================
// 4. UPDATE ORDER STATUS
// =======================
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// =======================
// 5. DELETE ORDER (optional)
// =======================
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};