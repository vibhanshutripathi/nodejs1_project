require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");

const app = express();

// Connect Database
connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
