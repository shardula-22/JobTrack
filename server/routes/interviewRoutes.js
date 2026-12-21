const express = require("express");
const router = express.Router();

const Interview = require("../models/Interview");
router.get("/test", (req, res) => {
  res.send("Interview API is Working!");
});
// GET - Fetch all interviews
router.get("/", async (req, res) => {
  try {
    const interviews = await Interview.find().sort({ date: 1 });
    res.status(200).json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Add interview
router.post("/", async (req, res) => {
  try {
    const newInterview = new Interview(req.body);
    const savedInterview = await newInterview.save();

    res.status(201).json(savedInterview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - Update interview
router.put("/:id", async (req, res) => {
  try {
    const updatedInterview = await Interview.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedInterview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.status(200).json(updatedInterview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Delete interview
router.delete("/:id", async (req, res) => {
  try {
    const deletedInterview = await Interview.findByIdAndDelete(
      req.params.id
    );

    if (!deletedInterview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.status(200).json({
      message: "Interview deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;