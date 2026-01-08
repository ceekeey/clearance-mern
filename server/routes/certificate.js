const express = require("express");
const PDFDocument = require("pdfkit");
const Clearance = require("../models/Clearance");
const QRCode = require("qrcode");
const mongoose = require("mongoose");
const path = require("path");

const router = express.Router();

router.get("/generate/:studentId", async (req, res) => {
  try {
    const studentId = req.params.studentId;

    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const clearance = await Clearance.findOne({ studentId }).populate(
      "studentId",
      "name matricNo"
    );

    if (!clearance) {
      return res.status(404).json({ message: "Clearance not found." });
    }

    if (
      clearance.examsofficerStatus !== "approved" &&
      clearance.hodStatus !== "approved"
    ) {
      return res.status(403).json({ message: "Clearance not approved." });
    }

    // 1. Set Landscape orientation and A4 size
    const doc = new PDFDocument({
      size: "A4",
      layout: "landscape", // Set to landscape
      margin: 50,
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=clearance_${clearance.studentId.matricNo}.pdf`
    );

    doc.pipe(res);

    // Get dimensions for landscape
    const pageWidth = doc.page.width;
    const pageHeight = doc.page.height;

    // ===== DESIGN ELEMENTS =====

    // Decorative Header Background
    doc.rect(0, 0, pageWidth, 100).fill("#f0fdf4");

    // Outer Professional Border
    doc
      .lineWidth(5)
      .rect(20, 20, pageWidth - 40, pageHeight - 40)
      .stroke("#2f855a");
    // Inner Thin Border
    doc
      .lineWidth(1)
      .rect(30, 30, pageWidth - 60, pageHeight - 60)
      .stroke("#2f855a");

    // School Logo (Centered)
    const logoPath = path.join(__dirname, "../assets/logo.jfif");
    doc.image(logoPath, pageWidth / 2 - 40, 15, { width: 80 });

    doc.moveDown(4);

    // School Name
    doc
      .fontSize(26)
      .fillColor("#1a202c")
      .font("Helvetica-Bold")
      .text("GOMBE STATE UNIVERSITY", { align: "center" });

    // Subtitle
    doc
      .fontSize(14)
      .fillColor("#2f855a")
      .font("Helvetica")
      .text("PRIMUS INTERPARES", { align: "center" });

    doc.moveDown(1);

    // Main Title
    doc
      .fontSize(30)
      .fillColor("#2f855a")
      .font("Helvetica-Bold")
      .text("CLEARANCE CERTIFICATE", { align: "center", characterSpacing: 2 });

    doc.moveDown(1.5);

    // Body Text
    doc
      .fontSize(16)
      .fillColor("#4a5568")
      .font("Helvetica")
      .text("This is to certify that", { align: "center" });

    doc.moveDown(0.5);

    // Student Name (Prominent)
    doc
      .fontSize(24)
      .fillColor("#1a202c")
      .font("Helvetica-Bold")
      .text(clearance.studentId.name.toUpperCase(), { align: "center" });

    doc.moveDown(0.5);

    doc
      .fontSize(16)
      .fillColor("#4a5568")
      .font("Helvetica")
      .text(`with Registration Number: ${clearance.studentId.matricNo}`, {
        align: "center",
      });

    doc.moveDown(1.5);

    // Updated text content: Removed Library, added Exams Officer
    doc
      .fontSize(14)
      .fillColor("#1a202c")
      .font("Helvetica")
      .text(
        "has successfully completed all clearance requirements from the Head of Department, Exams Officer, and Sports Unit, and is hereby cleared by the institution.",
        {
          align: "center",
          width: pageWidth - 200,
          lineGap: 5,
          indent: 0,
        }
      );

    // Footer: Date and Registrar
    const footerY = pageHeight - 150;

    // Date (Bottom Left)
    doc
      .fontSize(12)
      .text(`Date Issued: ${new Date().toDateString()}`, 80, footerY);

    // Signature Line (Bottom Right)
    doc
      .text("__________________________", pageWidth - 280, footerY)
      .text("Registrar", pageWidth - 280, footerY + 20, {
        width: 200,
        align: "center",
      });

    // QR Code for Verification (Bottom Center)
    const verificationURL = `http://localhost:5000/verify/${clearance._id}`;
    const qrDataUrl = await QRCode.toDataURL(verificationURL);
    const qrBuffer = Buffer.from(qrDataUrl.split(",")[1], "base64");

    doc.image(qrBuffer, pageWidth / 2 - 35, pageHeight - 120, { width: 70 });
    doc
      .fontSize(8)
      .text("Scan to verify", pageWidth / 2 - 50, pageHeight - 45, {
        width: 100,
        align: "center",
      });

    doc.end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
