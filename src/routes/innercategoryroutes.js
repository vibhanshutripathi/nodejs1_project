const express = require("express");
const router = express.Router();

const innercategory =require("../controllers/innercategoryController.js");

router.post("/createinnercategory", innercategory.createinnerCategory);
router.get("/getallinnercategory", innercategory.getallinnerCategories);
router.put("/updateinnercategory/:id", innercategory.updateinnerCategory);
router.delete("/deleteinnercategory/softDelete/:id",innercategory.deleteinnerCategory);

module.exports = router;