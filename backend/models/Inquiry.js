
const mongoose = require("mongoose");

const crmNoteSchema = new mongoose.Schema({
  note: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000,
  },
  createdBy: {
    type: String,
    default: "admin",
    trim: true,
    maxlength: 100,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const crmTimelineSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    trim: true,
    maxlength: 60,
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150,
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500,
  },
  actor: {
    type: String,
    default: "admin",
    trim: true,
    maxlength: 100,
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please add a name"],
    trim: true,
  },

  email: {
    type: String,
    required: [true, "Please add an email"],
    trim: true,
    lowercase: true,
  },

  phone: {
    type: String,
    trim: true,
    default: "",
  },

  service: {
    type: String,
    required: true,
    trim: true,
  },

  message: {
    type: String,
    required: [true, "Please add a message"],
    trim: true,
  },

  status: {
    type: String,
    enum: [
      "New Enquiry",
      "Contacted",
      "Discussion",
      "Proposal Sent",
      "Project Confirmed",
      "Not Proceeding",
    ],
    default: "New Enquiry",
  },

  // Advanced CRM fields
  priority: {
    type: String,
    enum: ["Low", "Normal", "High", "Urgent"],
    default: "Normal",
  },

  assignedTo: {
    type: String,
    trim: true,
    default: "",
    maxlength: 100,
  },

  followUpAt: {
    type: Date,
    default: null,
  },

  followUpReminderSentOn: {
    type: String,
    default: "",
    select: false,
  },

  // Keep old notes compatible with existing data
  internalNotes: {
    type: String,
    default: "",
    maxlength: 5000,
  },

  // Append-only note history
  crmNotes: {
    type: [crmNoteSchema],
    default: [],
  },

  // Per-inquiry activity timeline
  crmTimeline: {
    type: [crmTimelineSchema],
    default: [],
  },

  updatedBy: {
    type: String,
    default: "",
    maxlength: 100,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ priority: 1, followUpAt: 1 });
inquirySchema.index({ assignedTo: 1, followUpAt: 1 });

module.exports = mongoose.model("Inquiry", inquirySchema);
