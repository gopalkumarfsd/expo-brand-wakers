
const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const router = express.Router();

const Inquiry = require("../models/Inquiry");
const Subscriber = require("../models/Subscriber");
const AdminActivity = require("../models/AdminActivity");

const adminAuth = require("../middleware/adminAuth");
const adminLoginLimiter = require("../middleware/adminLoginLimiter");

// ======================================================
// HELPER: SAVE ADMIN ACTIVITY
// ======================================================

async function saveAdminActivity({
  type,
  title,
  message,
  entityType = "system",
  entityId = null,
  actor = "admin",
  metadata = {},
}) {
  try {
    return await AdminActivity.create({
      type,
      title,
      message,
      entityType,
      entityId: entityId ? String(entityId) : null,
      actor,
      metadata,
    });
  } catch (error) {
    // Activity logging failure should not break existing actions.
    console.error("Admin activity save error:", error.message);
    return null;
  }
}

// ======================================================
// ADMIN LOGIN
// POST /api/admin/login
// ======================================================

router.post("/login", adminLoginLimiter, async (req, res) => {
  try {
    const { username, password } = req.body || {};

    const ADMIN_USER = process.env.ADMIN_USER;
    const ADMIN_PASS_HASH = process.env.ADMIN_PASS_HASH;
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!ADMIN_USER || !ADMIN_PASS_HASH || !JWT_SECRET) {
      console.error(
        "Admin login configuration missing: check ADMIN_USER, ADMIN_PASS_HASH and JWT_SECRET"
      );

      return res.status(500).json({
        success: false,
        error: "Admin authentication is not configured on the server",
      });
    }

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        error: "Username and password are required",
      });
    }

    const usernameMatches = username.trim() === ADMIN_USER.trim();

    const passwordMatches = await bcrypt.compare(
      password,
      ADMIN_PASS_HASH
    );

    if (!usernameMatches || !passwordMatches) {
      return res.status(401).json({
        success: false,
        error: "Invalid username or password",
      });
    }

    const token = jwt.sign(
      {
        username: ADMIN_USER.trim(),
        role: "admin",
      },
      JWT_SECRET,
      {
        algorithm: "HS256",
        expiresIn: "8h",
      }
    );

    res.cookie("adminToken", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 8 * 60 * 60 * 1000,
  path: "/",
});

return res.json({
  success: true,
  message: "Login successful",
  token,
});
  } catch (error) {
    console.error("Admin login error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Login failed",
    });
  }
});



// ======================================================
// ADMIN LOGOUT — CLEAR HTTP-ONLY SESSION COOKIE
// POST /api/admin/logout
// ======================================================
router.post("/logout", (req, res) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  return res.json({ success: true, message: "Logged out successfully" });
});

// ======================================================
// GET ALL DASHBOARD DATA
// GET /api/admin/data
// PROTECTED
// ======================================================

router.get("/data", adminAuth, async (req, res) => {
  try {
    const [inquiries, subscribers] = await Promise.all([
      Inquiry.find().sort({ createdAt: -1 }),
      Subscriber.find().sort({ subscribedAt: -1 }),
    ]);

    return res.status(200).json({
      success: true,
      countInquiries: inquiries.length,
      countSubscribers: subscribers.length,
      inquiries,
      subscribers,
    });
  } catch (error) {
    console.error("Dashboard data error:", error);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// ======================================================
// GET RECENT ACTIVITY
// GET /api/admin/activity?limit=20
// PROTECTED
// ======================================================

router.get("/activity", adminAuth, async (req, res) => {
  try {
    const parsedLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isFinite(parsedLimit)
      ? Math.min(Math.max(parsedLimit, 1), 100)
      : 20;

    const activities = await AdminActivity.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    console.error("Recent activity error:", error);

    return res.status(500).json({
      success: false,
      error: "Recent activity fetch nahi ho saki",
    });
  }
});

// ======================================================
// GET NOTIFICATIONS
// GET /api/admin/notifications?limit=20
// PROTECTED
// ======================================================

router.get("/notifications", adminAuth, async (req, res) => {
  try {
    const parsedLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isFinite(parsedLimit)
      ? Math.min(Math.max(parsedLimit, 1), 100)
      : 20;

    const [notifications, unreadCount] = await Promise.all([
      AdminActivity.find()
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean(),

      AdminActivity.countDocuments({ isRead: false }),
    ]);

    return res.status(200).json({
      success: true,
      notifications,
      unreadCount,
    });
  } catch (error) {
    console.error("Notifications fetch error:", error);

    return res.status(500).json({
      success: false,
      error: "Notifications fetch nahi ho sakin",
    });
  }
});

// ======================================================
// MARK ONE NOTIFICATION AS READ
// PATCH /api/admin/notifications/:id/read
// PROTECTED
// ======================================================

router.patch(
  "/notifications/:id/read",
  adminAuth,
  async (req, res) => {
    try {
      if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
        return res.status(400).json({
          success: false,
          error: "Invalid notification ID",
        });
      }

      const notification = await AdminActivity.findByIdAndUpdate(
        req.params.id,
        { $set: { isRead: true } },
        { returnDocument: "after", runValidators: true }
      );

      if (!notification) {
        return res.status(404).json({
          success: false,
          error: "Notification nahi mili",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Notification read mark ho gayi",
        notification,
      });
    } catch (error) {
      console.error("Mark notification read error:", error);

      return res.status(500).json({
        success: false,
        error: "Notification update nahi ho saki",
      });
    }
  }
);

// ======================================================
// MARK ALL NOTIFICATIONS AS READ
// PATCH /api/admin/notifications/read-all
// PROTECTED
// ======================================================

router.patch(
  "/notifications/read-all",
  adminAuth,
  async (req, res) => {
    try {
      await AdminActivity.updateMany(
        { isRead: false },
        { $set: { isRead: true } }
      );

      return res.status(200).json({
        success: true,
        message: "Saari notifications read mark ho gayi",
      });
    } catch (error) {
      console.error("Mark all notifications read error:", error);

      return res.status(500).json({
        success: false,
        error: "Notifications update nahi ho sakin",
      });
    }
  }
);

// ======================================================
// UPDATE INQUIRY STATUS
// PUT /api/admin/inquiry/status/:id
// PROTECTED
// ======================================================

router.put(
  "/inquiry/status/:id",
  adminAuth,
  async (req, res) => {
    try {
      if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
        return res.status(400).json({
          success: false,
          error: "Invalid inquiry ID",
        });
      }

      const { status } = req.body || {};

      const allowedStatuses = [
        "New",
        "New Enquiry",
        "In Progress",
        "Contacted",
        "Discussion",
        "Proposal Sent",
        "Resolved",
        "Project Confirmed",
        "Not Proceeding",
      ];

      if (
        typeof status !== "string" ||
        !allowedStatuses.includes(status)
      ) {
        return res.status(400).json({
          success: false,
          error: "Valid inquiry status required",
        });
      }

      const inquiry = await Inquiry.findById(req.params.id);

      if (!inquiry) {
        return res.status(404).json({
          success: false,
          error: "Inquiry nahi mili",
        });
      }

      const previousStatus = inquiry.status || "New Enquiry";
      const actor = req.admin?.username || "admin";
      const now = new Date();

      inquiry.status = status;
      inquiry.updatedAt = now;
      inquiry.updatedBy = actor;

      // Add status change to the per-inquiry timeline.
      if (previousStatus !== status) {
        inquiry.crmTimeline.push({
          type: "status_updated",
          title: "Inquiry status updated",
          message: `Status changed from "${previousStatus}" to "${status}"`,
          actor,
          metadata: {
            from: previousStatus,
            to: status,
          },
          createdAt: now,
        });
      }

      await inquiry.save();

      await saveAdminActivity({
        type: "inquiry_status_updated",
        title: "Inquiry status updated",
        message: `Inquiry status changed to "${status}"`,
        entityType: "inquiry",
        entityId: inquiry._id,
        actor,
        metadata: {
          from: previousStatus,
          status,
        },
      });

      return res.status(200).json({
        success: true,
        message: "Status successfully update ho gaya",
        updatedInquiry: inquiry,
      });
    } catch (error) {
      console.error("Update inquiry status error:", error);

      return res.status(500).json({
        success: false,
        error: "Inquiry status update nahi ho saka",
      });
    }
  }
);

// ======================================================
// ADVANCED CRM UPDATE
// PATCH /api/admin/inquiry/:id/crm
// PROTECTED — ADMIN ONLY
// ======================================================

router.patch(
  "/inquiry/:id/crm",
  adminAuth,
  async (req, res) => {
    try {
      if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
        return res.status(400).json({
          success: false,
          error: "Invalid inquiry ID",
        });
      }

      const {
        priority,
        assignedTo,
        followUpAt,
        note,
        internalNotes,
      } = req.body || {};

      const actor = req.admin?.username || "admin";
      const allowedPriorities = ["Low", "Normal", "High", "Urgent"];

      const inquiry = await Inquiry.findById(req.params.id);

      if (!inquiry) {
        return res.status(404).json({
          success: false,
          error: "Inquiry nahi mili",
        });
      }

      const changes = [];
      const now = new Date();

      // -------------------------------
      // PRIORITY
      // -------------------------------

      if (priority !== undefined) {
        if (!allowedPriorities.includes(priority)) {
          return res.status(400).json({
            success: false,
            error: "Priority Low, Normal, High, ya Urgent honi chahiye",
          });
        }

        const oldValue = inquiry.priority || "Normal";

        if (oldValue !== priority) {
          changes.push({
            field: "priority",
            from: oldValue,
            to: priority,
          });
        }

        inquiry.priority = priority;
      }

      // -------------------------------
      // LEAD ASSIGNMENT
      // -------------------------------

      if (assignedTo !== undefined) {
        if (
          typeof assignedTo !== "string" ||
          assignedTo.trim().length > 100
        ) {
          return res.status(400).json({
            success: false,
            error: "Assigned person ka naam maximum 100 characters ka ho",
          });
        }

        const oldValue = inquiry.assignedTo || "";
        const newValue = assignedTo.trim();

        if (oldValue !== newValue) {
          changes.push({
            field: "assignedTo",
            from: oldValue || "Unassigned",
            to: newValue || "Unassigned",
          });
        }

        inquiry.assignedTo = newValue;
      }

      // -------------------------------
      // FOLLOW-UP DATE
      // -------------------------------

      if (followUpAt !== undefined) {
        let newDate = null;

        if (followUpAt !== null && followUpAt !== "") {
          newDate = new Date(followUpAt);

          if (Number.isNaN(newDate.getTime())) {
            return res.status(400).json({
              success: false,
              error: "Please provide a valid follow-up date",
            });
          }
        }

        const oldDate = inquiry.followUpAt
          ? new Date(inquiry.followUpAt)
          : null;

        const dateChanged =
          (oldDate?.getTime() ?? null) !==
          (newDate?.getTime() ?? null);

        if (dateChanged) {
          changes.push({
            field: "followUpAt",
            from: oldDate,
            to: newDate,
          });
          inquiry.followUpReminderSentOn = "";
        }

        inquiry.followUpAt = newDate;
      }

      // -------------------------------
      //  NOTE VALIDATION
      // -------------------------------

      let noteText = "";

      if (note !== undefined) {
        if (typeof note !== "string" || note.trim().length > 2000) {
          return res.status(400).json({
            success: false,
            error: "Note maximum 2000 characters ka ho",
          });
        }

        noteText = note.trim();
      } else if (internalNotes !== undefined) {
        if (
          typeof internalNotes !== "string" ||
          internalNotes.trim().length > 2000
        ) {
          return res.status(400).json({
            success: false,
            error: "Note maximum 2000 characters ka ho",
          });
        }

        noteText = internalNotes.trim();
      }

      // Reject a request that contains no CRM changes or note.
      if (
        changes.length === 0 &&
        noteText === "" &&
        priority === undefined &&
        assignedTo === undefined &&
        followUpAt === undefined
      ) {
        return res.status(400).json({
          success: false,
          error: "Kam se kam ek CRM field ya note provide karo",
        });
      }

      // -------------------------------
      // APPEND NOTE HISTORY
      // -------------------------------

      if (noteText) {
        inquiry.crmNotes.push({
          note: noteText,
          createdBy: actor,
          createdAt: now,
        });

        // Preserve compatibility with the old internalNotes field.
        // Append instead of replacing existing content.
        const previousNotes = inquiry.internalNotes || "";

        inquiry.internalNotes = previousNotes
          ? `${previousNotes}\n\n[${now.toISOString()}] ${noteText}`
          : noteText;

        inquiry.crmTimeline.push({
          type: "note_added",
          title: "Internal note added",
          message: `A note was added for ${inquiry.name}`,
          actor,
          metadata: {
            note: noteText.slice(0, 300),
          },
          createdAt: now,
        });
      }

      // -------------------------------
      // APPEND CRM FIELD CHANGES TO TIMELINE
      // -------------------------------

      if (changes.length > 0) {
        const labels = {
          priority: "Priority",
          assignedTo: "Lead assignment",
          followUpAt: "Follow-up date",
        };

        const formatValue = (value) => {
          if (value instanceof Date) {
            return value.toLocaleString();
          }

          if (value === null || value === undefined || value === "") {
            return "None";
          }

          return String(value);
        };

        const summary = changes
          .map((change) => {
            return `${labels[change.field]}: ${formatValue(
              change.from
            )} → ${formatValue(change.to)}`;
          })
          .join("; ");

        inquiry.crmTimeline.push({
          type: "crm_updated",
          title: "Lead details updated",
          message: summary.slice(0, 500),
          actor,
          metadata: { changes },
          createdAt: now,
        });
      }

      inquiry.updatedAt = now;
      inquiry.updatedBy = actor;

      await inquiry.save();

      // -------------------------------
      // GLOBAL ADMIN ACTIVITY
      // -------------------------------

      await saveAdminActivity({
        type: noteText
          ? "inquiry_note_added"
          : "inquiry_crm_updated",
        title: noteText
          ? "Inquiry note added"
          : "Inquiry CRM details updated",
        message: `CRM updated for ${inquiry.name}`,
        entityType: "inquiry",
        entityId: inquiry._id,
        actor,
        metadata: {
          changes,
          noteAdded: Boolean(noteText),
        },
      });

      return res.status(200).json({
        success: true,
        message: "Inquiry CRM successfully update ho gaya",
        updatedInquiry: inquiry,
      });
    } catch (error) {
      console.error("Update inquiry CRM error:", error);

      return res.status(500).json({
        success: false,
        error: "Inquiry CRM details update nahi ho sakin",
      });
    }
  }
);

// ======================================================
// DELETE INQUIRY
// DELETE /api/admin/inquiry/:id
// PROTECTED
// ======================================================

router.delete(
  "/inquiry/:id",
  adminAuth,
  async (req, res) => {
    try {
      if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
        return res.status(400).json({
          success: false,
          error: "Invalid inquiry ID",
        });
      }

      const deletedInquiry = await Inquiry.findByIdAndDelete(
        req.params.id
      );

      if (!deletedInquiry) {
        return res.status(404).json({
          success: false,
          error: "Inquiry nahi mili",
        });
      }

      await saveAdminActivity({
        type: "inquiry_deleted",
        title: "Inquiry deleted",
        message: "An inquiry was deleted from the dashboard",
        entityType: "inquiry",
        entityId: deletedInquiry._id,
        actor: req.admin?.username || "admin",
      });

      return res.status(200).json({
        success: true,
        message: "Inquiry deleted successfully",
      });
    } catch (error) {
      console.error("Delete inquiry error:", error);

      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

// ======================================================
// DELETE SUBSCRIBER
// DELETE /api/admin/subscriber/:id
// PROTECTED
// ======================================================

router.delete(
  "/subscriber/:id",
  adminAuth,
  async (req, res) => {
    try {
      if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
        return res.status(400).json({
          success: false,
          error: "Invalid subscriber ID",
        });
      }

      const deletedSubscriber = await Subscriber.findByIdAndDelete(
        req.params.id
      );

      if (!deletedSubscriber) {
        return res.status(404).json({
          success: false,
          error: "Subscriber nahi mila",
        });
      }

      await saveAdminActivity({
        type: "subscriber_deleted",
        title: "Subscriber deleted",
        message: "A subscriber was deleted from the dashboard",
        entityType: "subscriber",
        entityId: deletedSubscriber._id,
        actor: req.admin?.username || "admin",
      });

      return res.status(200).json({
        success: true,
        message: "Subscriber deleted successfully",
      });
    } catch (error) {
      console.error("Delete subscriber error:", error);

      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);

module.exports = router;
