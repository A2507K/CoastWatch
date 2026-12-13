const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CoastWatch Backend is running!",
    database: mongoose.connection.readyState === 1
      ? "Connected"
      : "Disconnected",
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`CoastWatch server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });