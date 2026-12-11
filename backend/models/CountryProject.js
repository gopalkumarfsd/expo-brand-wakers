const mongoose = require("mongoose");

const countryProjectSchema = new mongoose.Schema(
  {
    country: {
      type: String,
      required: true,
      enum: [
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
      ],
      index: true,
    },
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

countryProjectSchema.index({ country: 1, isPublished: 1, displayOrder: 1, createdAt: 1 });

module.exports = mongoose.model("CountryProject", countryProjectSchema);
