const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const db = require("../database/db");

// Upload a file
router.post(
  "/upload",
  upload.single("file"),
  (req, res) => {

    const filename = req.file.originalname;
    const filePath = req.file.path;
    const fileSize = req.file.size;

    const sql = `
      INSERT INTO files (filename, path, size)
      VALUES (?, ?, ?)
    `;

    db.run(
      sql,
      [filename, filePath, fileSize],
      function (err) {

        if (err) {
          return res.status(500).json({
            success: false,
            error: err.message
          });
        }

        res.status(201).json({
          success: true,
          message: "File uploaded successfully",
          file: {
            id: this.lastID,
            filename: filename,
            path: filePath,
            size: fileSize
          }
        });

      }
    );
  }
);
router.get("/:id", (req, res) => {

  const fileId = req.params.id;

  const sql = `
    SELECT *
    FROM files
    WHERE id = ?
  `;

  db.get(sql, [fileId], (err, row) => {

    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message
      });
    }

    if (!row) {
      return res.status(404).json({
        success: false,
        message: "File not found"
      });
    }

    res.json({
      success: true,
      file: row
    });

  });

});
// List files
router.get("/", (req, res) => {

  const sql = `
    SELECT *
    FROM files
    ORDER BY uploaded_at DESC
  `;

  db.all(sql, [], (err, rows) => {

    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message
      });
    }

    res.json({
      success: true,
      count: rows.length,
      files: rows
    });

  });
});

module.exports = router;