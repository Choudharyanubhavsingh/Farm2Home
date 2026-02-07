import Product from "../models/Product.js";

/* ================= ADD PRODUCT ================= */
export const addProduct = async (req, res) => {
  try {
    const { name, price, offerPrice, category, stock } = req.body;

    // ✅ description MUST be array
    const description = Array.isArray(req.body.description)
      ? req.body.description
      : [req.body.description];

    // ✅ images MUST come from multer
    const image = req.files?.map((file) => file.path);

    if (
      !name ||
      !price ||
      !offerPrice ||
      !category ||
      !Array.isArray(description) ||
      description.length === 0 ||
      !Array.isArray(image) ||
      image.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product data",
      });
    }

    const product = await Product.create({
      name,
      description,
      price,
      offerPrice,
      category,
      image,
      stock: stock || 0,
    });

    res.status(201).json({
      success: true,
      product,
    });
  } catch (err) {
    console.error("ADD PRODUCT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* ================= PRODUCT LIST ================= */
export const productList = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

/* ================= PRODUCT BY ID ================= */
export const productById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false });
    res.json({ success: true, product });
  } catch {
    res.status(500).json({ success: false });
  }
};

/* ================= CHANGE STOCK ================= */
export const changeStock = async (req, res) => {
  try {
    const { id, stock } = req.body;
    await Product.findByIdAndUpdate(id, { stock });
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};
