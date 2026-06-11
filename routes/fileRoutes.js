const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

router.post(
  "/upload",
  upload.single("file"),
  (req, res) => {
    res.status(201).json({
      success: true,
      file: req.file,
    });
  }
);

router.get("/", (req, res) => {
  res.json({
    message: "File routes working",
  });
});

module.exports = router;
