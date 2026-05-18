const express = require("express");
const router = express.Router();

const categoryController= require("../controllers/category/categoryController")

router.post("/createCategory", categoryController.createCategory);
router.get("/getAllCategory", categoryController.getAllCategory);
router.put("/updateCategory/:id", categoryController.updateCategory);
router.delete("/deleteCategory/:id", categoryController.deleteCategory);
router.put("/fixCategory", categoryController.fixOldCategories);
router.put("/softDelete/:id", categoryController.softDeleteCategory);



module.exports = router;