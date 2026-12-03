const mongoose = require("mongoose");

const galleryImageSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "Exhibition Stand Design & Fabrication",
        "Graphic Design & Brand Identity",
        "Web, Social Media & Digital Branding",
      ],
      index: true,
    },
    serviceKey: { type: String, trim: true, lowercase: true, default: "general", index: true, maxlength: 120 },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2048,
    },
    title: { type: String, trim: true, maxlength: 150, default: "" },
    altText: { type: String, trim: true, maxlength: 250, default: "" },
    displayOrder: { type: Number, default: 0, min: 0, max: 100000 },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

galleryImageSchema.index({ category: 1, serviceKey: 1, displayOrder: 1, createdAt: 1 });

module.exports = mongoose.model("GalleryImage", galleryImageSchema);
