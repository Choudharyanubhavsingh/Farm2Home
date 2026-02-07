// // import User from "../models/User.js";

// // // Update User CartData : /api/cart/update
// // export const updateCart = async (req, res) => {
// //   try {
// //     const userId = req.userId;        // ✅ FIX IS HERE
// //     const { cartItems } = req.body;

// //     await User.findByIdAndUpdate(
// //       userId,
// //       { cartItems },
// //       { new: true }
// //     );

// //     res.json({ success: true, message: "Cart Updated" });
// //   } catch (error) {
// //     console.log(error.message);
// //     res.json({ success: false, message: error.message });
// //   }
// // };
// import User from "../models/User.js";

// // Update User CartData : /api/cart/update
// export const updateCart = async (req, res) => {
//   try {
//     console.log("🔥 CART UPDATE HIT");
//     console.log("USER ID:", req.userId);
//     console.log("CART ITEMS:", req.body.cartItems);

//     const user = await User.findByIdAndUpdate(
//       req.userId,
//       { cartItems: req.body.cartItems },
//       { new: true }
//     );

//     console.log("SAVED CART IN DB:", user.cartItems);

//     res.json({ success: true });
//   } catch (error) {
//     console.log("❌ CART ERROR:", error.message);
//     res.json({ success: false, message: error.message });
//   }
// };


import User from "../models/User.js";

// Update User CartData : /api/cart/update
export const updateCart = async (req, res) => {
  try {
    const cartItems = req.body.cartItems;

    // Ignore empty cart updates
    if (!cartItems || Object.keys(cartItems).length === 0) {
      return res.json({ success: true });
    }

    await User.findByIdAndUpdate(
      req.userId,
      { cartItems },
      { new: true }
    );

    res.json({ success: true });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
