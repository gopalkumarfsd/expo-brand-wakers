const Inquiry = require("../models/Inquiry");
const sendEmail = require("./sendEmail");

const INDIA_TIME_ZONE = "Asia/Kolkata";
const REMINDER_HOUR = 9;
const CHECK_INTERVAL_MS = 60 * 1000;
const TERMINAL_STATUSES = ["Project Confirmed", "Not Proceeding"];

let isRunning = false;

const indiaDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: INDIA_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
});

function getIndiaDateParts(date) {
  return Object.fromEntries(
    indiaDateFormatter
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map(({ type, value }) => [type, value]),
  );
}

function escapeHtml(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function formatFollowUpDate(date) {
  return new Date(date).toLocaleString("en-IN", {
    timeZone: INDIA_TIME_ZONE,
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function buildReminderEmail(inquiries, now) {
  const overdue = inquiries.filter(
    (inquiry) => new Date(inquiry.followUpAt) < now,
  );
  const dueToday = inquiries.length - overdue.length;

  const rows = inquiries
    .map((inquiry) => {
      const isOverdue = new Date(inquiry.followUpAt) < now;
      const label = isOverdue ? "Overdue" : "Due today";
      const labelColor = isOverdue ? "#b42318" : "#ef4f25";
      const details = [
        inquiry.service,
        inquiry.phone,
        inquiry.assignedTo
          ? `Assigned to ${inquiry.assignedTo}`
          : "Unassigned",
      ]
        .filter(Boolean)
        .map(escapeHtml)
        .join(" &middot; ");

      return `
        <tr>
          <td style="padding:14px 12px;border-bottom:1px solid #eee;">
            <strong>${escapeHtml(inquiry.name || "New inquiry")}</strong><br>
            <span style="color:#666;font-size:13px;">${escapeHtml(inquiry.email || "")}</span>
            ${details ? `<br><span style="color:#666;font-size:13px;">${details}</span>` : ""}
          </td>
          <td style="padding:14px 12px;border-bottom:1px solid #eee;white-space:nowrap;">
            <strong style="color:${labelColor};">${label}</strong><br>
            <span style="color:#666;font-size:13px;">${escapeHtml(formatFollowUpDate(inquiry.followUpAt))}</span>
          </td>
        </tr>
      `;
    })
    .join("");

  return {
    overdueCount: overdue.length,
    dueTodayCount: dueToday,
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;color:#252525;max-width:680px;margin:0 auto;">
        <div style="background:#171717;padding:22px 26px;border-bottom:4px solid #ef4f25;">
          <h1 style="margin:0;color:#fff;font-size:21px;">Expo Brand Wakers</h1>
          <p style="margin:7px 0 0;color:#ddd;font-size:13px;">Daily CRM follow-up reminders</p>
        </div>
        <div style="padding:24px 12px;">
          <p style="margin:0 0 18px;color:#444;line-height:1.6;">
            ${overdue.length} overdue and ${dueToday} due today.
          </p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
            style="border:1px solid #eee;border-collapse:collapse;font-size:14px;">
            <thead>
              <tr style="background:#f7f7f7;text-align:left;">
                <th style="padding:12px;">Inquiry</th>
                <th style="padding:12px;">Follow-up</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <p style="margin:18px 0 0;color:#777;font-size:12px;">
            This daily reminder includes overdue follow-ups and follow-ups scheduled for today (India time).
          </p>
        </div>
      </div>
    `,
  };
}

async function sendFollowUpReminderDigest(now = new Date()) {
  if (isRunning) return;

  const dateParts = getIndiaDateParts(now);
  if (Number(dateParts.hour) < REMINDER_HOUR) return;

  const dateKey = `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
  const indiaDayEnd = new Date(`${dateKey}T23:59:59.999+05:30`);

  if (!process.env.EMAIL_USER?.trim()) {
    throw new Error("EMAIL_USER is required to send CRM follow-up reminders.");
  }

  isRunning = true;
  try {
    const dueInquiries = await Inquiry.find({
      followUpAt: { $lte: indiaDayEnd },
      status: { $nin: TERMINAL_STATUSES },
      followUpReminderSentOn: { $ne: dateKey },
    })
      .select("name email phone service assignedTo followUpAt")
      .lean();

    if (dueInquiries.length === 0) return;

    const claimedInquiries = [];
    for (const inquiry of dueInquiries) {
      const claimed = await Inquiry.findOneAndUpdate(
        {
          _id: inquiry._id,
          followUpReminderSentOn: { $ne: dateKey },
        },
        { $set: { followUpReminderSentOn: dateKey } },
        { new: true, timestamps: false },
      ).lean();

      if (claimed) claimedInquiries.push(claimed);
    }

    if (claimedInquiries.length === 0) return;

    const { overdueCount, dueTodayCount, html } = buildReminderEmail(
      claimedInquiries,
      now,
    );

    try {
      await sendEmail({
        email: process.env.EMAIL_USER.trim(),
        subject: `CRM follow-ups: ${overdueCount} overdue, ${dueTodayCount} due today`,
        html,
      });
    } catch (error) {
      try {
        await Inquiry.updateMany(
          {
            _id: { $in: claimedInquiries.map((inquiry) => inquiry._id) },
            followUpReminderSentOn: dateKey,
          },
          { $set: { followUpReminderSentOn: "" } },
          { timestamps: false },
        );
      } catch (releaseError) {
        console.error(
          "Unable to release failed follow-up reminder claims:",
          releaseError.message,
        );
      }

      throw error;
    }

    console.log(
      `CRM follow-up reminder email sent: ${claimedInquiries.length} inquiries (${dateKey}).`,
    );
  } finally {
    isRunning = false;
  }
}

function startFollowUpReminderScheduler() {
  if (!process.env.EMAIL_USER?.trim()) {
    console.error(
      "CRM follow-up reminder scheduler not started: EMAIL_USER is not configured.",
    );
    return;
  }

  let retryAfter = 0;
  const run = () => {
    if (Date.now() < retryAfter) return;

    sendFollowUpReminderDigest().catch((error) => {
      retryAfter = Date.now() + 10 * 60 * 1000;
      console.error("CRM follow-up reminder error:", error.message);
    });
  };

  run();
  const timer = setInterval(run, CHECK_INTERVAL_MS);
  timer.unref();
}

module.exports = {
  startFollowUpReminderScheduler,
};
