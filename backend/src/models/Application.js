const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: 2
    },
    position: {
      type: String,
      required: [true, "Job position is required"],
      trim: true,
      minlength: 2
    },
    date: {
      type: String,
      required: [true, "Applied date is required"]
    },
    status: {
      type: String,
      enum: ["Pending", "Selected", "Rejected"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);