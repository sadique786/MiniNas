const db = require("./database/db");
require("dotenv").config();

const path = require("path");
const fileRoutes = require("./routes/fileRoutes");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);
app.use(cors());
app.use(express.json());
app.use("/api/files", fileRoutes);

app.get("/", (req, res) => {
  res.json({
    project: "MiniNAS",
    status: "Running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    uptime: process.uptime()
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`MiniNAS running on port ${PORT}`);
});
