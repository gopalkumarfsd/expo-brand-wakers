
const mongoose = require('mongoose');

const adminActivitySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: [
       
  'inquiry_created',
  'inquiry_status_updated',
  'inquiry_deleted',
  'subscriber_deleted',
  'inquiry_crm_updated',
  'portfolio_created',
  'portfolio_updated',
  'portfolio_deleted',
  'country_project_created',
  'country_project_updated',
  'country_project_deleted'

      ]
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    },

    entityType: {
      type: String,
      enum: [
        'inquiry',
        'subscriber',
        'system',
        'portfolio',
        'country_project'
      ],
      default: 'system'
    },

    entityId: {
      type: String,
      default: null
    },

    actor: {
      type: String,
      default: 'admin',
      trim: true
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },

    isRead: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Latest activities first
adminActivitySchema.index({ createdAt: -1 });

// Efficient unread activity lookup
adminActivitySchema.index({
  isRead: 1,
  createdAt: -1
});

module.exports = mongoose.model(
  'AdminActivity',
  adminActivitySchema
);
