const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please add a project title"],
      trim: true,
      maxlength: 150,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Exhibition Stand Design & Fabrication",
        "Graphic Design & Brand Identity",
        "Web, Social Media & Digital Branding",
      ],
      default: "Exhibition Stand Design & Fabrication",
    },
    description: {
      type: String,
      trim: true,
      maxlength: 3000,
      default: "",
    },
   
    clientName: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "",
    },

    location: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "",
    },

    coverImage: {
      type: String,
      required: [true, "Please add a project image URL"],
      trim: true,
    },

    gallery: {
      type: [String],
      default: [],
    },

    featured: {
      type: Boolean,
      default: false,
    },

    showOnHomepage: {
      type: Boolean,
      default: false,
    },

    showOnOurWork: {
      type: Boolean,
      default: true,
    },

    published: {
      type: Boolean,
      default: true,
    },

    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
