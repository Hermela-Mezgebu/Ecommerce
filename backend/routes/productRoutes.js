const express = require("express");
const Product = require("../models/product");
const upload = require("../middleware/upload");

const router = express.Router();

/* ================= CREATE PRODUCT ================= */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      image: req.file ? req.file.path : "", // Cloudinary URL
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= GET ALL PRODUCTS ================= */
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

/* ================= GET SINGLE PRODUCT ================= */
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

/* ================= DELETE PRODUCT ================= */
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

module.exports = router;
