const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path"); // 1. Import path

const authRoutes = require("./routes/auth");
const clearanceRoutes = require("./routes/clearance");
const certificateRoutes = require("./routes/certificate");
const verifyRoutes = require("./routes/verify");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://ceekeey:S2OKaRizwlEgcknz@cluster0.h7xwc0k.mongodb.net/school_clearance?appName=Cluster0"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// --- API ROUTES ---
app.use("/api/certificate", certificateRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/clearance", clearanceRoutes);
app.use("/verify", verifyRoutes);

// --- SPA SERVING LOGIC ---

// 2. Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, "public")));

// 3. The "catch-all" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
