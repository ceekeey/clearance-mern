const express = require("express");
const User = require("../models/User");
const Clearance = require("../models/Clearance");

const router = express.Router();

// 1. Update the calculation logic
const calculateOverallStatus = (clearance) => {
  if (
    clearance.hodStatus === "approved" &&
    clearance.examsofficerStatus === "approved" && // Changed from libraryStatus
    clearance.sportsStatus === "approved"
  ) {
    return "approved";
  }

  if (
    clearance.hodStatus === "rejected" ||
    clearance.examsofficerStatus === "rejected" || // Changed from libraryStatus
    clearance.sportsStatus === "rejected"
  ) {
    return "rejected";
  }

  return "pending";
};

// 2. Update the PUT route
router.put("/update/:id", async (req, res) => {
  try {
    const { role, status, comment } = req.body;
    const clearance = await Clearance.findById(req.params.id);

    if (!clearance)
      return res.status(404).json({ message: "Clearance not found" });

    // Map the role "examsofficer" to the correct field
    if (role === "hod") clearance.hodStatus = status;
    if (role === "examsofficer") clearance.examsofficerStatus = status; // Changed
    if (role === "sports") clearance.sportsStatus = status;

    clearance.comment = comment || clearance.comment;
    clearance.overallStatus = calculateOverallStatus(clearance);

    await clearance.save();
    res.json({ message: "Status updated", clearance });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
/**
 * POST /api/clearance/request
 * Student requests clearance
 */
router.post("/request", async (req, res) => {
  try {
    const { studentId } = req.body;

    // Fetch real student from DB
    const student = await User.findById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });
    if (student.role !== "student")
      return res
        .status(400)
        .json({ message: "Only students can request clearance" });

    const existing = await Clearance.findOne({ studentId });
    if (existing)
      return res.status(400).json({ message: "Clearance already requested" });

    const clearance = new Clearance({
      studentId: student._id,
      studentName: student.name,
      matricNo: student.matricNo,
    });

    await clearance.save();
    res.status(201).json({ message: "Clearance requested", clearance });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * GET /api/clearance/status/:studentId
 * Get student clearance status
 */
router.get("/status/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;
    const clearance = await Clearance.findOne({ studentId });
    if (!clearance)
      return res.status(404).json({ message: "Clearance not found" });

    // Calculate overallStatus
    const { hodStatus, libraryStatus, sportsStatus } = clearance;
    let overallStatus = "pending";
    if (
      hodStatus === "approved" &&
      libraryStatus === "approved" &&
      sportsStatus === "approved"
    ) {
      overallStatus = "approved";
    } else if (
      hodStatus === "rejected" ||
      libraryStatus === "rejected" ||
      sportsStatus === "rejected"
    ) {
      overallStatus = "rejected";
    }
    clearance.overallStatus = overallStatus;

    res.json(clearance);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET /api/clearance/all
// GET /api/clearance/all
router.get("/all", async (req, res) => {
  try {
    const clearances = await Clearance.find();

    // recalculate overallStatus for each record
    clearances.forEach((c) => {
      c.overallStatus = calculateOverallStatus(c);
    });

    const stats = {
      total: clearances.length,
      approved: clearances.filter((c) => c.overallStatus === "approved").length,
      pending: clearances.filter((c) => c.overallStatus === "pending").length,
      rejected: clearances.filter((c) => c.overallStatus === "rejected").length,
    };

    res.json({ clearances, stats });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/clearance/pending
router.get("/pending", async (req, res) => {
  try {
    const pendingClearances = await Clearance.find({
      $or: [
        { hodStatus: "pending" },
        { libraryStatus: "pending" },
        { sportsStatus: "pending" },
      ],
    });

    // Compute stats
    const total = pendingClearances.length;
    const approved = pendingClearances.filter(
      (c) => c.overallStatus === "approved"
    ).length;
    const pending = pendingClearances.filter(
      (c) => c.overallStatus === "pending"
    ).length;
    const rejected = pendingClearances.filter(
      (c) => c.overallStatus === "rejected"
    ).length;

    res.json({
      clearances: pendingClearances,
      stats: { total, approved, pending, rejected },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// PUT /api/clearance/update/:id
router.put("/update/:id", async (req, res) => {
  try {
    const { role, status, comment } = req.body;

    const clearance = await Clearance.findById(req.params.id);
    if (!clearance) {
      return res.status(404).json({ message: "Clearance not found" });
    }

    if (role === "hod") clearance.hodStatus = status;
    if (role === "library") clearance.libraryStatus = status;
    if (role === "sports") clearance.sportsStatus = status;

    clearance.comment = comment || clearance.comment;
    clearance.overallStatus = calculateOverallStatus(clearance);

    await clearance.save();
    res.json({ message: "Status updated", clearance });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
