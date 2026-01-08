const express = require("express");
const Clearance = require("../models/Clearance");

const router = express.Router();

// Verify certificate
router.get("/:clearanceId", async (req, res) => {
  const clearance = await Clearance.findById(req.params.clearanceId)
    .populate("student", "name matricNo");

  if (!clearance) {
    return res.status(404).send("Invalid Certificate");
  }

  if (clearance.overallStatus !== "approved") {
    return res.status(400).send("Clearance not approved");
  }

  // Simple verification page (HTML)
  res.send(`
    <h2>Certificate Verification</h2>
    <p><strong>Student Name:</strong> ${clearance.student.name}</p>
    <p><strong>Registration Number:</strong> ${clearance.student.matricNo}</p>
    <p><strong>Status:</strong> CLEARED</p>
    <p><strong>Date Issued:</strong> ${clearance.updatedAt.toDateString()}</p>
  `);
});

module.exports = router;
