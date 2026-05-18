const express = require("express");
const router = express.Router();

const { createSubCategory, getSubCategories, updateSubCategory, deleteSubCategory } = require("../controllers/subcategorycontroller.js");

router.post("/create", createSubCategory);
router.get("/all", getSubCategories);
router.put("/subcategory/:id", updateSubCategory);
router.delete("/subcategory/softDelete/:id", deleteSubCategory);

module.exports = router;