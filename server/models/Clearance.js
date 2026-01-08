const mongoose = require("mongoose");

const clearanceSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to User collection
      required: true,
    },
    studentName: String, // optional, can keep for backup
    matricNo: String,
    examsofficerStatus: { type: String, default: "pending" }, // Updated name
    hodStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    libraryStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "approved",
    },
    sportsStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "approved",
    },
    overallStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    comment: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Clearance", clearanceSchema);
