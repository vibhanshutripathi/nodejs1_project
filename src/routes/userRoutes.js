const express = require("express");
const router = express.Router();
const userController = require("../controllers/user/userController");

router.post("/createUser", userController.createUser);
router.get("/getAllUser", userController.getUsers);
router.get("/getUser/:id", userController.getUserById);
router.put("/updateUser/:id", userController.updateUser);
router.delete("/deleteUser/:id", userController.deleteUser);

module.exports = router;