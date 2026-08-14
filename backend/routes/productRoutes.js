const express = require("express");
const router = express.Router();

const {
    getProducts,
    addProduct,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

// Get all products
router.get("/", getProducts);

// Get product by ID
router.get("/:id", getProductById);

// Add a new product
router.post("/", addProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;