const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const express = require("express");
const router = express.Router();

const Portfolio = require("../models/Portfolio");
const adminAuth = require("../middleware/adminAuth");
const AdminActivity = require("../models/AdminActivity");

const allowedCategories = [
  "Exhibition Stand Design & Fabrication",
  "Graphic Design & Brand Identity",
  "Web, Social Media & Digital Branding",
];

const allowedFields = [
  "title",
  "category",
  "description",
  "clientName",
  "location",
  "coverImage",
  "gallery",
  "featured",
  "published",
  "displayOrder",
  "showOnHomepage",
  "showOnOurWork",
];

function validateProject(body, isUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Valid project data required.";
  }

  if (!isUpdate || body.title !== undefined) {
    if (
      typeof body.title !== "string" ||
      !body.title.trim() ||
      body.title.trim().length > 150
    ) {
      return "Project title is required and must be under 150 characters.";
    }
  }

  if (
    body.category !== undefined &&
    !allowedCategories.includes(body.category)
  ) {
    return "Invalid project category.";
  }

  for (const field of ["description", "clientName", "location", "coverImage"]) {
    if (body[field] !== undefined && typeof body[field] !== "string") {
      return `${field} must be a string.`;
    }
  }

  if (body.description && body.description.length > 3000) {
    return "Description must be under 3000 characters.";
  }

  for (const field of ["clientName", "location"]) {
    if (body[field] && body[field].length > 150) {
      return `${field} must be under 150 characters.`;
    }
  }

  if (body.coverImage !== undefined) {
    try {
      const url = new URL(body.coverImage.trim());

      if (!["http:", "https:"].includes(url.protocol)) {
        return "Image URL must use HTTP or HTTPS.";
      }
    } catch {
      return "A valid cover image URL is required.";
    }
  } else if (!isUpdate) {
    return "A cover image URL is required.";
  }

  if (body.gallery !== undefined) {
    if (
      !Array.isArray(body.gallery) ||
      body.gallery.length > 30 ||
      !body.gallery.every((item) => {
        if (typeof item !== "string") return false;

        try {
          return ["http:", "https:"].includes(new URL(item).protocol);
        } catch {
          return false;
        }
      })
    ) {
      return "Gallery must contain valid image URLs (maximum 30).";
    }
  }

  for (const field of [
    "featured",
    "published",
    "showOnHomepage",
    "showOnOurWork",
  ]) {
    if (body[field] !== undefined && typeof body[field] !== "boolean") {
      return `${field} must be true or false.`;
    }
  }

  if (
    body.displayOrder !== undefined &&
    (!Number.isInteger(body.displayOrder) ||
      body.displayOrder < 0 ||
      body.displayOrder > 100000)
  ) {
    return "Display order must be an integer between 0 and 100000.";
  }

  return null;
}

async function logActivity({ type, title, message, project, req }) {
  try {
    await AdminActivity.create({
      type,
      title,
      message,
      entityType: "portfolio",
      entityId: String(project._id),
      actor: req.user?.username || "admin",
      metadata: {
        projectTitle: project.title,
        category: project.category,
      },
    });
  } catch (error) {
    console.error("Portfolio activity log error:", error.message);
  }
}

/* =====================================================
   IMAGE UPLOAD
   The browser sends the file as the raw request body
   (no multipart), so no extra dependency is needed.
   The real file type is checked from the file's own
   bytes, never from the Content-Type or file name.
===================================================== */

const UPLOAD_DIR = path.join(__dirname, "..", "uploads");
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

function detectImageType(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;

  // JPEG
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpg";
  }

  // PNG
  const pngSignature = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  ]);
  if (buffer.subarray(0, 8).equals(pngSignature)) return "png";

  // GIF
  const gifHeader = buffer.subarray(0, 6).toString("ascii");
  if (gifHeader === "GIF87a" || gifHeader === "GIF89a") return "gif";

  // WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }

  return null;         // SVG and everything else is rejected on purpose
}

function uploadErrorHandler(err, req, res, next) {
  if (err && (err.type === "entity.too.large" || err.status === 413)) {
    return res.status(413).json({
      success: false,
      error: "Image is too large. Maximum size is 5 MB.",
    });
  }

  return next(err);
}

// ADMIN: Upload a project image, returns its public URL
router.post(
  "/upload",
  adminAuth,
  express.raw({
    type: ["image/*", "application/octet-stream"],
    limit: MAX_UPLOAD_BYTES,
  }),
  async (req, res) => {
    try {
      const file = req.body;

      if (!Buffer.isBuffer(file) || file.length === 0) {
        return res.status(400).json({
          success: false,
          error: "No image received. Please choose an image file.",
        });
      }

      const extension = detectImageType(file);

      if (!extension) {
        return res.status(400).json({
          success: false,
          error: "Only JPG, PNG, WEBP or GIF images are allowed.",
        });
      }

      await fs.promises.mkdir(UPLOAD_DIR, { recursive: true });

      const filename = `${crypto.randomBytes(16).toString("hex")}.${extension}`;

      await fs.promises.writeFile(path.join(UPLOAD_DIR, filename), file, {
        flag: "wx",
      });

      const baseUrl = (
        process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get("host")}`
      ).replace(/\/$/, "");

      return res.status(201).json({
        success: true,
        url: `${baseUrl}/uploads/${filename}`,
        filename,
      });
    } catch (error) {
      console.error("Portfolio upload error:", error.message);

      return res.status(500).json({
        success: false,
        error: "Unable to upload image.",
      });
    }
  },
  uploadErrorHandler,
);

/* PUBLIC: Featured projects for the Home page */
router.get("/featured", async (req, res, next) => {
  try {
    const projects = await Portfolio.find({
      showOnHomepage: true,
      published: true,
    })
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
});

// PUBLIC: Published projects for the website
router.get("/", async (req, res) => {
  try {
    const projects = await Portfolio.find({ published: true, showOnOurWork: true })
      .sort({ displayOrder: 1, createdAt: -1 })
      .select("-__v")
      .lean();

    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    console.error("Portfolio fetch error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch portfolio projects.",
    });
  }
});

// ADMIN: All projects, including unpublished ones

router.get("/admin/all", adminAuth, async (req, res) => {
  try {
    const projects = await Portfolio.find()
      .sort({ displayOrder: 1, createdAt: -1 })
      .select("-__v")
      .lean();

    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    }); 
  } catch (error) {
    console.error("Admin portfolio fetch error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Unable to fetch admin portfolio projects.",
    });
  }
});

// ADMIN: Create a project
router.post("/", adminAuth, async (req, res) => {
  try {
    const validationError = validateProject(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        error: validationError,
      });
    }

    const projectData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        projectData[field] =
          typeof req.body[field] === "string" &&
          [
            "title",
            "description",
            "clientName",
            "location",
            "coverImage", 
          ].includes(field)
            ? req.body[field].trim()
            : req.body[field];
      }
    }

    const project = await Portfolio.create(projectData);

    await logActivity({
      type: "portfolio_created",
      title: "Portfolio project created",
      message: `Created portfolio project "${project.title}"`,
      project,
      req,
    });

    return res.status(201).json({
      success: true,
      message: "Portfolio project created successfully.",
      data: project,
    });
  } catch (error) {
    console.error("Portfolio create error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Unable to create portfolio project.",
    });
  }
});

// ADMIN: Update a project
router.put("/:id", adminAuth, async (req, res) => {
  try {
    if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid portfolio project ID.",
      });
    }

    const validationError = validateProject(req.body, true);

    if (validationError) {
      return res.status(400).json({
        success: false,
        error: validationError,
      });
    }

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] =
          typeof req.body[field] === "string" &&
          [
            "title",
            "description",
            "clientName",
            "location",
            "coverImage",
          ].includes(field)
            ? req.body[field].trim()
            : req.body[field];
      }
    }

    const project = await Portfolio.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { returnDocument: "after", runValidators: true },
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        error: "Portfolio project not found.",
      });
    }

    await logActivity({
      type: "portfolio_updated",
      title: "Portfolio project updated",
      message: `Updated portfolio project "${project.title}"`,
      project,
      req,
    });

    return res.status(200).json({
      success: true,
      message: "Portfolio project updated successfully.",
      data: project,
    });
  } catch (error) {
    console.error("Portfolio update error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Unable to update portfolio project.",
    });
  }
});

// ADMIN: Delete a project
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid portfolio project ID.",
      });
    }

    const project = await Portfolio.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: "Portfolio project not found.",
      });
    }

    await logActivity({
      type: "portfolio_deleted",
      title: "Portfolio project deleted",
      message: `Deleted portfolio project "${project.title}"`,
      project,
      req,
    });

    return res.status(200).json({
      success: true,
      message: "Portfolio project deleted successfully.",
    });
  } catch (error) {
    console.error("Portfolio delete error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Unable to delete portfolio project.",
    });
  }
});

module.exports = router;
