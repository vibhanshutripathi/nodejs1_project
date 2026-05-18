const express = require("express");
const router = express.Router();

const productController = require("../controllers/productcategoryController");

router.post("/create", productController.createProduct);
router.get("/get", productController.getProducts);
router.put("/update/:id", productController.updateProduct);
router.delete("/delete/:id", productController.deleteProduct);

module.exports = router;