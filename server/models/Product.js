import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    description: {
      type: [String], // ✅ ARRAY
      required: true,
    },

    price: { type: Number, required: true },
    offerPrice: { type: Number, required: true },

    category: { type: String, required: true },

    image: {
      type: [String], // ✅ ARRAY
      required: true,
    },

    stock: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);
