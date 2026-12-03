const express = require("express");
const mongoose = require("mongoose");
const GalleryImage = require("../models/GalleryImage");
const adminAuth = require("../middleware/adminAuth");
const AdminActivity = require("../models/AdminActivity");

const router = express.Router();

const CATEGORIES = [
  "Exhibition Stand Design & Fabrication",
  "Graphic Design & Brand Identity",
  "Web, Social Media & Digital Branding",
];

function validateCategory(category) {
  return CATEGORIES.includes(category);
}

function validateImageUrl(value) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > 2048) {
    return false;
  }
  try {
    const url = new URL(value.trim());
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function validateFields(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "Valid image data is required.";
  if (!partial || body.category !== undefined) {
    if (!validateCategory(body.category)) return "Select a valid service gallery.";
  }
  if (!partial || body.imageUrl !== undefined) {
    if (!validateImageUrl(body.imageUrl)) return "A valid HTTP or HTTPS image URL is required.";
  }
  if (body.serviceKey !== undefined && (typeof body.serviceKey !== "string" || !/^[a-z0-9-]{1,120}$/.test(body.serviceKey))) return "Valid individual service key is required.";
  for (const key of ["title", "altText"]) {
    if (body[key] !== undefined && (typeof body[key] !== "string" || body[key].length > (key === "title" ? 150 : 250))) {
      return `${key} must be text within the allowed length.`;
    }
  }
  if (body.displayOrder !== undefined && (!Number.isInteger(body.displayOrder) || body.displayOrder < 0 || body.displayOrder > 100000)) {
    return "Display order must be an integer from 0 to 100000.";
  }
  if (body.isPublished !== undefined && typeof body.isPublished !== "boolean") return "isPublished must be true or false.";
  return null;
}

async function logGalleryActivity(req, action, image) {
  try {
    await AdminActivity.create({
      type: `gallery_${action}`,
      title: `Gallery image ${action}`,
      message: `${action} image in "${image.category}" gallery`,
      entityType: "gallery",
      entityId: String(image._id),
      actor: req.admin?.username || "admin",
      metadata: { category: image.category, imageUrl: image.imageUrl },
    });
  } catch (error) {
    // Activity logging is supplementary; do not fail a successful gallery update.
    console.warn("Gallery activity log skipped:", error.message);
  }
}

// PUBLIC: read published gallery images for a service.
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const serviceKey = typeof req.query.serviceKey === "string" && req.query.serviceKey ? req.query.serviceKey : "general";
    if (!validateCategory(category)) {
      return res.status(400).json({ success: false, error: "A valid gallery category is required." });
    }
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(60, Math.max(1, Number.parseInt(req.query.limit, 10) || 40));
    const filter = { category, serviceKey, isPublished: true };
    const [data, total] = await Promise.all([
      GalleryImage.find(filter)
        .sort({ displayOrder: 1, createdAt: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select("category imageUrl title altText displayOrder createdAt")
        .lean(),
      GalleryImage.countDocuments(filter),
    ]);
    const pages = Math.max(1, Math.ceil(total / limit));
    return res.json({ success: true, count: data.length, total, page, pages, limit, data });
  } catch (error) {
    console.error("Public gallery fetch failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to load this gallery." });
  }
});

// ADMIN: all images for one service, including unpublished images.
router.get("/admin/all", adminAuth, async (req, res) => {
  try {
    const { category } = req.query;
    const serviceKey = typeof req.query.serviceKey === "string" && req.query.serviceKey ? req.query.serviceKey : "general";
    if (!validateCategory(category)) {
      return res.status(400).json({ success: false, error: "A valid gallery category is required." });
    }
    const data = await GalleryImage.find({ category, serviceKey })
      .sort({ displayOrder: 1, createdAt: 1, _id: 1 })
      .lean();
    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Admin gallery fetch failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to load gallery management." });
  }
});

// ADMIN: create a gallery image from a URL or uploaded-image URL.
router.post("/", adminAuth, async (req, res) => {
  try {
    const validationError = validateFields(req.body);
    if (validationError) return res.status(400).json({ success: false, error: validationError });

    const imageUrl = req.body.imageUrl.trim();
    const duplicate = await GalleryImage.findOne({ category: req.body.category, serviceKey: req.body.serviceKey || "general", imageUrl });
    if (duplicate) return res.status(409).json({ success: false, error: "This image URL is already in this gallery." });

    const last = await GalleryImage.findOne({ category: req.body.category, serviceKey: req.body.serviceKey || "general" }).sort({ displayOrder: -1 }).select("displayOrder").lean();
    const image = await GalleryImage.create({
      category: req.body.category,
      serviceKey: req.body.serviceKey || "general",
      imageUrl,
      title: (req.body.title || "").trim(),
      altText: (req.body.altText || req.body.title || "").trim(),
      displayOrder: req.body.displayOrder ?? ((last?.displayOrder ?? -1) + 1),
      isPublished: req.body.isPublished ?? true,
    });
    await logGalleryActivity(req, "created", image);
    return res.status(201).json({ success: true, message: "Gallery image added.", data: image });
  } catch (error) {
    console.error("Gallery image create failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to add this gallery image." });
  }
});

// ADMIN: update image details, URL, visibility or order.
router.put("/:id", adminAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, error: "Invalid image ID." });
    const validationError = validateFields(req.body, true);
    if (validationError) return res.status(400).json({ success: false, error: validationError });

    const update = {};
    for (const field of ["category", "serviceKey", "imageUrl", "title", "altText", "displayOrder", "isPublished"]) {
      if (req.body[field] !== undefined) update[field] = typeof req.body[field] === "string" ? req.body[field].trim() : req.body[field];
    }
    if (update.imageUrl && update.category) {
      const duplicate = await GalleryImage.findOne({ _id: { $ne: req.params.id }, category: update.category, serviceKey: update.serviceKey || "general", imageUrl: update.imageUrl });
      if (duplicate) return res.status(409).json({ success: false, error: "This image URL is already in this gallery." });
    }
    const image = await GalleryImage.findByIdAndUpdate(req.params.id, { $set: update }, { new: true, runValidators: true });
    if (!image) return res.status(404).json({ success: false, error: "Gallery image not found." });
    await logGalleryActivity(req, "updated", image);
    return res.json({ success: true, message: "Gallery image updated.", data: image });
  } catch (error) {
    console.error("Gallery image update failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to update this gallery image." });
  }
});

// ADMIN: save order for the selected service.
router.put("/reorder/bulk", adminAuth, async (req, res) => {
  try {
    const { category, serviceKey = "general", orderedIds } = req.body || {};
    if (!validateCategory(category) || !Array.isArray(orderedIds) || orderedIds.length > 10000 || !orderedIds.every(mongoose.isValidObjectId)) {
      return res.status(400).json({ success: false, error: "Valid category and ordered image IDs are required." });
    }
    const operations = orderedIds.map((id, index) => ({
      updateOne: { filter: { _id: id, category, serviceKey }, update: { $set: { displayOrder: index } } },
    }));
    if (operations.length) await GalleryImage.bulkWrite(operations);
    return res.json({ success: true, message: "Gallery order saved." });
  } catch (error) {
    console.error("Gallery reorder failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to save gallery order." });
  }
});

// ADMIN: delete a gallery record (uploaded file cleanup is intentionally separate).
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, error: "Invalid image ID." });
    const image = await GalleryImage.findByIdAndDelete(req.params.id);
    if (!image) return res.status(404).json({ success: false, error: "Gallery image not found." });
    await logGalleryActivity(req, "deleted", image);
    return res.json({ success: true, message: "Gallery image deleted." });
  } catch (error) {
    console.error("Gallery image delete failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to delete this gallery image." });
  }
});

module.exports = router;
