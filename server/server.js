
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Main test route
app.get("/", (req, res) => {
  res.send("JobTrack Backend is Running!");
});

// Application routes
const applicationRoutes = require("./routes/applicationRoutes");
app.use("/api/applications", applicationRoutes);

// Interview routes
const interviewRoutes = require("./routes/interviewRoutes");
app.use("/api/interviews", interviewRoutes);
// Company API Routes
const companyRoutes = require("./routes/companyRoutes");

app.use("/api/companies", companyRoutes);

// Temporary interview test route
app.get("/api/interviews-check", (req, res) => {
  res.send("Server Interview Check Working!");
});

console.log("Application routes loaded!");
console.log("Interview routes loaded!");

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(5000, () => {
      console.log("JobTrack Server running on port 5000");
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
  });
