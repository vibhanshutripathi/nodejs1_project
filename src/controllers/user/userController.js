// const User = require("../../models/user");
// const bcrypt = require("bcryptjs");


// // CREATE USER
// exports.createUser = async (req, res) => {
//   try {
//     const { name, email, password, contact } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "Email already registered" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       contact,
//     });

//     res.status(201).json(user);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


// // GET ALL USERS
// exports.getUsers = async (req, res) => {
//   const users = await User.find().select("-password");
//   res.json(users);
// };


// // GET SINGLE USER
// exports.getUserById = async (req, res) => {
//   const user = await User.findById(req.params.id).select("-password");
//   res.json(user);
// };


// // UPDATE USER
// exports.updateUser = async (req, res) => {
//   const user = await User.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );
//   res.json(user);
// };


// // DELETE USER
// exports.deleteUser = async (req, res) => {
//   await User.findByIdAndDelete(req.params.id);
//   res.json({ message: "User deleted successfully" });
// };