
const mongoose = require("mongoose");

const preparationTaskSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: [
      "Aptitude",
      "Coding",
      "Technical",
      "Company Research",
      "HR Preparation",
    ],
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    industry: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    website: {
      type: String,
      default: "",
    },
    notes: {
      type: String,
      default: "",
    },

    // COMPANY PREPARATION CHECKLIST
    preparationTasks: {
      type: [preparationTaskSchema],
      default: () => [
        { category: "Aptitude", title: "Practice aptitude questions" },
        { category: "Coding", title: "Practice coding problems" },
        { category: "Technical", title: "Revise technical subjects" },
        { category: "Company Research", title: "Research company and job role" },
        { category: "HR Preparation", title: "Prepare HR interview questions" },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);
