require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const analyzeRoute = require("./src/routes/analyze");
const recruiterSimRoute = require("./src/routes/recruiterSim");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/analyze", analyzeRoute);
app.use("/api/recruiter-simulation", recruiterSimRoute);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`Resume AI Copilot running at http://localhost:${PORT}`);
});
