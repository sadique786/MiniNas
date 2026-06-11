require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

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

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`MiniNAS running on port ${PORT}`);
});
