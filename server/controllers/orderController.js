import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Address from "../models/Address.js";

// ================= PLACE ORDER =================
export const placeOrderCOD = async (req, res) => {
  try {
    const userId = req.userId;
    const { items, address } = req.body;

    if (!userId || !items || items.length === 0 || !address) {
      return res.json({ success: false, message: "Invalid data" });
    }

    let amount = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) continue; // 🔥 avoid crash
      amount += product.offerPrice * item.quantity;
    }

    amount += Math.floor(amount * 0.02);

    await Order.create({
      userId: userId.toString(), // DB stores string
      items: items.map(i => ({
        product: i.productId,
        quantity: i.quantity
      })),
      amount,
      address,
      paymentType: "COD",
      status: "Order Placed",
      isPaid: false
    });

    res.json({ success: true, message: "Order Placed" });
  } catch (err) {
    console.log("placeOrderCOD:", err.message);
    res.json({ success: false, message: err.message });
  }
};

// ================= GET USER ORDERS =================
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.json({ success: false, orders: [] });
    }

    const orders = await Order.find({ userId: userId.toString() })
      .populate("items.product")
      .populate("address")
      .sort({ createdAt: -1 });

    console.log("✅ Orders found:", orders.length);

    res.json({ success: true, orders });
  } catch (err) {
    console.log("getUserOrders:", err.message);
    res.json({ success: false, orders: [] });
  }
};

// ================= SELLER ORDERS =================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("items.product")
      .populate("address")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (err) {
    res.json({ success: false, orders: [] });
  }
};
