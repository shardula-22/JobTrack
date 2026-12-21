
const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["Online", "Offline"],
      required: true,
    },
    round: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Scheduled", "Completed", "Cancelled"],
      default: "Scheduled",
    },

    // Interview Notes
    notes: {
      type: String,
      default: "",
    },

    // Preparation Checklist
    preparationTasks: [
      {
        task: {
          type: String,
          required: true,
        },
        completed: {
          type: Boolean,
          default: false,
        },
      },
    ],

    // Company Research Notes
    companyNotes: {
      type: String,
      default: "",
    },

    // Questions for Interviewer
    questionsToAsk: {
      type: String,
      default: "",
    },

    // Interview Feedback
    feedback: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interview", interviewSchema);
