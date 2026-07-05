import { Router } from "express";
import { uploadSingle, uploadMultiple } from "../middleware/upload.js";
import { asyncHandler } from "../middleware/errorHandler.js";

const router = Router();

// POST /api/admin/upload - single image
router.post(
  "/upload",
  (req, res, next) => {
    uploadSingle(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, error: err.message });
      }
      next();
    });
  },
  asyncHandler(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No file uploaded" });
    }
    const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    res.json({ success: true, data: { url, filename: req.file.filename } });
  })
);

// POST /api/admin/upload/multiple - multiple images
router.post(
  "/upload/multiple",
  (req, res, next) => {
    uploadMultiple(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, error: err.message });
      }
      next();
    });
  },
  asyncHandler(async (req, res) => {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, error: "No files uploaded" });
    }
    const files = req.files.map((file) => ({
      url: `${req.protocol}://${req.get("host")}/uploads/${file.filename}`,
      filename: file.filename,
    }));
    res.json({ success: true, data: files });
  })
);

export default router;
