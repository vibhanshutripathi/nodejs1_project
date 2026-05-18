const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController.js");
const { auth } = require("../middlewares/auth.middleware.js");

router.post("/createUser", userController.createUser);
router.post("/loginuser", userController.loginUser);
router.post("/logout", auth, userController.logoutUser); 
router.post("/forgot-password",userController.forgotPassword);
router.post("/verify-otp",userController.verifyOtp);
router.post("/reset-password",userController.resetPassword);
router.post("/change-password", auth,userController.changePassword);
module.exports = router;