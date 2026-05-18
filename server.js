require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");
const userRoutes = require("./src/routes/userRoutes");
const categoryRoutes = require("./src/routes/categoryroutes");
const subcategoryRoutes = require("./src/routes/subcategoryroutes");
const innercategoryRoutes = require("./src/routes/innercategoryroutes");
const productcategoryRoutes = require("./src/routes/productcategoryroutes");
const uploads = require("./src/routes/uploadroutes.js");



const app = express();

// Connect Database
connectDB();

app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/subcategory", subcategoryRoutes);
app.use("/api/innercategory", innercategoryRoutes);
app.use("/api/productcategory", productcategoryRoutes);
app.use("/api",uploads);
app.use("/uploads",express.static("uploads"));
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
