const express = require("express");
const router = express.Router();

const SiteContent = require("../models/SiteContent");
const adminAuth = require("../middleware/adminAuth");

const CONTENT_KEY_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validateContent(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Valid content data is required.";
  }

  if (
    typeof body.key !== "string" ||
    !CONTENT_KEY_PATTERN.test(body.key.trim().toLowerCase())
  ) {
    return "Content key must contain only lowercase letters, numbers and hyphens.";
  }

  if (
    body.content === undefined ||
    body.content === null ||
    typeof body.content !== "object" ||
    Array.isArray(body.content)
  ) {
    return "Content must be a JSON object.";
  }

  if (body.published !== undefined && typeof body.published !== "boolean") {
    return "Published must be true or false.";
  }

  return null;
}

router.get("/:key", async (req, res, next) => {
  try {
    const key = req.params.key.trim().toLowerCase();

    if (!CONTENT_KEY_PATTERN.test(key)) {
      return res.status(400).json({
        success: false,
        error: "Invalid content key.",
      });
    }

    const item = await SiteContent.findOne({
      key,
      published: true,
    })
      .select("key content updatedAt")
      .lean();

    if (!item) {
      return res.status(404).json({
        success: false,
        error: "Published content not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/admin/all", adminAuth, async (req, res, next) => {
  try {
    const items = await SiteContent.find()
      .sort({ key: 1 })
      .select("-__v")
      .lean();

    return res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    next(error);
  }
});

router.put("/:key", adminAuth, async (req, res, next) => {
  try {
    const validationError = validateContent({
      ...req.body,
      key: req.params.key,
    });

    if (validationError) {
      return res.status(400).json({
        success: false,
        error: validationError,
      });
    }

    const key = req.params.key.trim().toLowerCase();
    const item = await SiteContent.findOneAndUpdate(
      { key },
      {
        $set: {
          content: req.body.content,
          published:
            req.body.published === undefined ? true : req.body.published,
        },
      },
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true,
      },
    ).lean();

    return res.status(200).json({
      success: true,
      message: "Website content saved.",
      data: item,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
