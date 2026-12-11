const express = require("express");
const mongoose = require("mongoose");
const CountryProject = require("../models/CountryProject");
const adminAuth = require("../middleware/adminAuth");
const AdminActivity = require("../models/AdminActivity");

const router = express.Router();
const COUNTRIES = [
  "india",
  "germany",
  "france",
  "poland",
  "netherlands",
  "uk",
  "usa",    
  "uae",
  "italy",
  "spain",
];

function isValidImageUrl(value) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > 2048) return false;
  try {
    return ["http:", "https:"].includes(new URL(value.trim()).protocol);
  } catch {
    return false;
  }
}

function validateProject(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "Valid project data is required.";
  if ((!partial || body.country !== undefined) && !COUNTRIES.includes(body.country)) {
    return "Select a valid country.";
  }
  if ((!partial || body.imageUrl !== undefined) && !isValidImageUrl(body.imageUrl)) {
    return "A valid HTTP or HTTPS image URL is required.";
  }
  if (body.title !== undefined && (typeof body.title !== "string" || body.title.length > 150)) {
    return "Project title must be text within 150 characters.";
  }
  if (body.altText !== undefined && (typeof body.altText !== "string" || body.altText.length > 250)) {
    return "Image description must be text within 250 characters.";
  }
  if (body.displayOrder !== undefined && (!Number.isInteger(body.displayOrder) || body.displayOrder < 0 || body.displayOrder > 100000)) {
    return "Display order must be an integer from 0 to 100000.";
  }
  if (body.isPublished !== undefined && typeof body.isPublished !== "boolean") {
    return "isPublished must be true or false.";
  }
  return null;
}

async function logActivity(req, action, project) {
  try {
    await AdminActivity.create({
      type: `country_project_${action}`,
      title: `Country project ${action}`,     
      message: `${action} project in "${project.country}"`,
      entityType: "country_project",
      entityId: String(project._id),
      actor: req.admin?.username || "admin",
      metadata: { country: project.country, imageUrl: project.imageUrl },
    });
  } catch (error) {
    console.warn("Country project activity log skipped:", error.message);
  }
}

// Public project counts for the homepage and country cards.
router.get("/counts", async (req, res) => {
  try {
    const grouped = await CountryProject.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: "$country", count: { $sum: 1 } } },
    ]);
    const counts = Object.fromEntries(COUNTRIES.map((country) => [country, 0]));  
    for (const item of grouped) counts[item._id] = item.count;
    return res.json({ success: true, data: counts });  
  } catch (error) {
    console.error("Country project counts fetch failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to load project counts." });
  }
});

// Public published projects for one country.
router.get("/", async (req, res) => {
  try {
    const { country } = req.query;
    if (typeof country !== "string" || !COUNTRIES.includes(country)) {
      return res.status(400).json({ success: false, error: "A valid country is required." });
    }

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(60, Math.max(1, Number.parseInt(req.query.limit, 10) || 40));
    const filter = { country, isPublished: true };
    const [data, total] = await Promise.all([
      CountryProject.find(filter)
        .sort({ displayOrder: 1, createdAt: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select("country imageUrl title altText displayOrder createdAt")
        .lean(),
      CountryProject.countDocuments(filter),
    ]);
    return res.json({
      success: true,
      count: data.length,
      total,
      page,
      pages: Math.max(1, Math.ceil(total / limit)),
      limit,
      data,
    });
  } catch (error) {
    console.error("Country project fetch failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to load country projects." });
  }
});

router.get("/admin/all", adminAuth, async (req, res) => {
  try {
    const { country } = req.query;
    if (typeof country !== "string" || !COUNTRIES.includes(country)) {
      return res.status(400).json({ success: false, error: "A valid country is required." });
    }
    const data = await CountryProject.find({ country })
      .sort({ displayOrder: 1, createdAt: 1, _id: 1 })
      .lean();
    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Admin country projects fetch failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to load country project management." }); 
  }
});

router.post("/", adminAuth, async (req, res) => {
  try {
    const validationError = validateProject(req.body);
    if (validationError) return res.status(400).json({ success: false, error: validationError });

    const imageUrl = req.body.imageUrl.trim();
    const duplicate = await CountryProject.findOne({ country: req.body.country, imageUrl });
    if (duplicate) return res.status(409).json({ success: false, error: "This image is already listed for this country." });

    const last = await CountryProject.findOne({ country: req.body.country })
      .sort({ displayOrder: -1 })
      .select("displayOrder")
      .lean();
    const project = await CountryProject.create({
      country: req.body.country,
      imageUrl,
      title: (req.body.title || "").trim(),
      altText: (req.body.altText || req.body.title || "").trim(),
      displayOrder: req.body.displayOrder ?? ((last?.displayOrder ?? -1) + 1),
      isPublished: req.body.isPublished ?? true,
    });
    await logActivity(req, "created", project);
    return res.status(201).json({ success: true, message: "Country project added.", data: project });
  } catch (error) {
    console.error("Country project create failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to add this country project." });
  }
});

router.put("/:id", adminAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, error: "Invalid project ID." });
    const validationError = validateProject(req.body, true);
    if (validationError) return res.status(400).json({ success: false, error: validationError });

    const update = {};
    for (const field of ["country", "imageUrl", "title", "altText", "displayOrder", "isPublished"]) {
      if (req.body[field] !== undefined) update[field] = typeof req.body[field] === "string" ? req.body[field].trim() : req.body[field];
    }
    if (update.country || update.imageUrl) {
      const current = await CountryProject.findById(req.params.id).select("country imageUrl").lean();
      if (!current) return res.status(404).json({ success: false, error: "Country project not found." });
      const country = update.country || current.country;
      const imageUrl = update.imageUrl || current.imageUrl;
      const duplicate = await CountryProject.findOne({
        _id: { $ne: req.params.id },
        country,
        imageUrl,
      });
      if (duplicate) return res.status(409).json({ success: false, error: "This image is already listed for this country." });
    }

    const project = await CountryProject.findByIdAndUpdate(req.params.id, { $set: update }, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, error: "Country project not found." });
    await logActivity(req, "updated", project);
    return res.json({ success: true, message: "Country project updated.", data: project });
  } catch (error) {
    console.error("Country project update failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to update this country project." });
  }
});

router.delete("/:id", adminAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, error: "Invalid project ID." });
    const project = await CountryProject.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: "Country project not found." });
    await logActivity(req, "deleted", project);
    return res.json({ success: true, message: "Country project deleted." });
  } catch (error) {
    console.error("Country project delete failed:", error.message);
    return res.status(500).json({ success: false, error: "Unable to delete this country project." });
  }
});

module.exports = router;
