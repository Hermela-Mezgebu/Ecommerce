const express = require("express");
const Product = require("../models/product");
const upload = require("../middleware/upload");

const router = express.Router();

/* ================= CREATE PRODUCT ================= */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    console.log("FILE:", req.file);

    const product = new Product({
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      brand: req.body.brand,
      price: req.body.price,
      countInStock: req.body.countInStock,

      // ✅ FIX: use Cloudinary URL
      image: req.file ? req.file.path : null,
    });

    const savedProduct = await product.save();

    res.status(201).json(savedProduct);
  } catch (error) {
    console.error("ERROR:", error);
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

// UPDATE product
router.put("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = req.body.name;
    product.price = req.body.price;
    product.description = req.body.description;
    product.category = req.body.category;
    product.brand = req.body.brand;
    product.countInStock = req.body.countInStock;
    product.image = req.body.image;

    const updated = await product.save();
    res.json(updated);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

/* ================= DELETE PRODUCT ================= */
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

module.exports = router;
