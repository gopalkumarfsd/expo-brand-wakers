const Inquiry = require("../models/Inquiry");
const AdminActivity = require("../models/AdminActivity");
const sendEmail = require("../utils/sendEmail");

// Escape user input before placing it inside HTML.
const escapeHtml = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (char) => 
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;", 
        "'": "&#39;",
      })[char]
  );

// CUSTOMER EMAIL LAYOUT
// Existing customer email design is preserved.
const emailLayout = (content, includeLogo = false) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Expo Brand Wakers</title>
</head>

<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#252525;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background:#f3f4f6;padding:30px 12px;">
    <tr>
      <td align="center">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
          style="width:100%;max-width:600px;background:#ffffff;">

          <tr>
            <td align="${includeLogo ? "center" : "left"}"
              style="background:#171717;padding:27px 30px;border-bottom:5px solid #ef4f25;text-align:${includeLogo ? "center" : "left"};">

              ${
                includeLogo
                  ? `
                    <img
                      src="cid:expoBrandWakersLogo"
                      alt="Expo Brand Wakers Logo"
                      width="180"
                      style="display:block;width:180px;max-width:100%;height:auto;margin:0 auto;border:0;outline:none;text-decoration:none;"
                    />
                  `
                  : `
                    <p style="margin:0;color:#fff;font-size:24px;font-weight:800;text-align:left;">
                      <span style="color:#ffffff;">EXPO</span><span style="color:#ef4f25;"> BRAND WAKERS</span>
                    </p>

                    <p style="margin:8px 0 0;color:#d1d1d1;font-size:12px;letter-spacing:1.5px;text-align:left;">
                      <span style="color:#ef4f25;">EXHIBITION</span><span style="color:#d1d1d1;"> • </span><span style="color:#ffffff;">BRANDING</span><span style="color:#d1d1d1;"> • </span><span style="color:#ef4f25;">EXPERIENCE</span>
                    </p>
                  `
              }

            </td>
          </tr>

          <tr>
            <td style="padding:32px 30px;">
              ${content}
            </td>
          </tr>

          ${
            includeLogo
              ? `
                <tr>
                  <td align="center"
                    style="background:#171717;padding:23px 20px;text-align:center;border-top:4px solid #ef4f25;">

                    <p style="margin:0 0 8px;font-size:20px;line-height:1.5;font-weight:800;text-align:center;">
                      <span style="color:#ffffff;">EXPO </span><span style="color:#ef4f25;">BRAND WAKERS</span>
                    </p>

                    <p style="margin:0;font-size:12px;line-height:1.8;letter-spacing:1.2px;text-align:center;">
                      <span style="color:#ef4f25;">EXHIBITION</span><span style="color:#d1d1d1;"> • </span><span style="color:#ffffff;">BRANDING</span><span style="color:#d1d1d1;"> • </span><span style="color:#ef4f25;">EXPERIENCE</span>
                    </p>

                  </td>
                </tr>
              `
              : `
                <tr>
                  <td style="background:#171717;padding:23px 30px;text-align:center;">

                    <p style="margin:0 0 8px;color:#fff;font-size:14px;font-weight:bold;">
                      Expo Brand Wakers
                    </p>

                    <p style="margin:0;color:#bdbdbd;font-size:12px;line-height:1.7;">
                      Exhibition Stall Design &amp; Fabrication<br>
                      Branding • Printing • Event Solutions
                    </p>

                    <p style="margin:16px 0 0;color:#888;font-size:11px;line-height:1.6;">
                      This is an automated email regarding your inquiry.
                    </p>

                  </td>
                </tr>
              `
          }

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

// ADMIN EMAIL LAYOUT
// Header: Only logo image.
// Footer: Only EXPO BRAND WAKERS + tagline.
const adminEmailLayout = (content) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Inquiry - Expo Brand Wakers</title>
</head>

<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#252525;">

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background:#f3f4f6;padding:30px 12px;">

    <tr>
      <td align="center">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
          style="width:100%;max-width:600px;background:#ffffff;">

          <!-- ADMIN HEADER: LOGO ONLY -->
          <tr>
            <td align="center"
              style="background:#171717;padding:27px 30px;border-bottom:5px solid #ef4f25;text-align:center;">

              <img
                src="cid:expoBrandWakersLogo"
                alt="Expo Brand Wakers Logo"
                width="180"
                style="display:block;width:180px;max-width:100%;height:auto;margin:0 auto;border:0;outline:none;text-decoration:none;"
              />

            </td>
          </tr>

          <!-- ADMIN EMAIL CONTENT -->
          <tr>
            <td style="padding:32px 30px;">
              ${content}
            </td>
          </tr>

          <!-- ADMIN FOOTER: BRAND NAME + TAGLINE ONLY -->
          <tr>
            <td align="center"
              style="background:#171717;padding:23px 20px;text-align:center;border-top:4px solid #ef4f25;">

              <p style="margin:0 0 8px;font-size:20px;line-height:1.5;font-weight:800;text-align:center;">
                <span style="color:#ffffff;">EXPO </span><span style="color:#ef4f25;">BRAND WAKERS</span>
              </p>
             
              <p style="margin:0;font-size:12px;line-height:1.8;letter-spacing:1.2px;text-align:center;">
                <span style="color:#ef4f25;">EXHIBITION</span><span style="color:#d1d1d1;"> • </span><span style="color:#ffffff;">BRANDING</span><span style="color:#d1d1d1;"> • </span><span style="color:#ef4f25;">EXPERIENCE</span>
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>

  </table>

</body>
</html>
`;

const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body; 
    // Validate required fields.
    if (!name || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        error: "Please fill all required fields",
      });
    }

    // 1. Save inquiry.
    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      service,
      message,
    });

    // 2. Create admin activity.
    try {
      await AdminActivity.create({
        type: "inquiry_created",
        title: "New inquiry received",
        message: `New inquiry from ${name} for ${service}`,
        entityType: "inquiry",
        entityId: String(inquiry._id),
        actor: "website visitor",
        metadata: { name, service },
        isRead: false,
      });
    } catch (activityError) {
      console.error(
        "Inquiry activity save failed:",
        activityError.message 
      );
    }

    // Prepare safe values for HTML emails.
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

    // 3. CUSTOMER THANK-YOU EMAIL.
    // Customer email content and layout remain unchanged.
    try {
      const customerEmailContent = `
        <div style="text-align:center;margin-bottom:28px;">

          <div style="display:inline-block;width:58px;height:58px;line-height:58px;border-radius:50%;background:#fff0eb;color:#ef4f25;font-size:30px;font-weight:bold;">
            &#10003;
          </div>

          <p style="margin:20px 0 8px;color:#ef4f25;font-size:12px;font-weight:bold;letter-spacing:2px;">
            INQUIRY RECEIVED
          </p>

          <h1 style="margin:0;color:#171717;font-size:28px;line-height:1.3;">
            Thank You, ${safeName}!
          </h1>

        </div>

        <p style="margin:0 0 16px;color:#4b5563;font-size:15px;line-height:1.8;">
          Thank you for contacting <strong>Expo Brand Wakers</strong>.
          We appreciate your interest in our services.
        </p>

        <p style="margin:0 0 25px;color:#4b5563;font-size:15px;line-height:1.8;">
          We have received your inquiry. Our team will review your
          requirements and get back to you as soon as possible.
        </p>

        <div style="border:1px solid #eee;border-radius:9px;overflow:hidden;">

          <div style="background:#171717;padding:15px 18px;">
            <h2 style="margin:0;color:#fff;font-size:16px;">
              Your Inquiry Summary
            </h2>
          </div>

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
            style="font-size:14px;">

            <tr>
              <td style="padding:15px 18px;color:#777;border-bottom:1px solid #eee;width:35%;">
                Service
              </td>
              <td style="padding:15px 18px;color:#222;font-weight:bold;border-bottom:1px solid #eee;">
                ${safeService}
              </td>
            </tr>

            <tr>
              <td style="padding:15px 18px;color:#777;border-bottom:1px solid #eee;">
                Email
              </td>
              <td style="padding:15px 18px;color:#222;border-bottom:1px solid #eee;word-break:break-word;">
                ${safeEmail}
              </td>
            </tr>

            <tr>
              <td style="padding:15px 18px;color:#777;border-bottom:1px solid #eee;">
                Phone
              </td>
              <td style="padding:15px 18px;color:#222;border-bottom:1px solid #eee;">
                ${safePhone}
              </td>
            </tr>

            <tr>
              <td style="padding:15px 18px;color:#777;vertical-align:top;">
                Message
              </td>
              <td style="padding:15px 18px;color:#444;line-height:1.7;word-break:break-word;">
                ${safeMessage}
              </td>
            </tr>

          </table>
        </div>

        <p style="margin:27px 0 5px;color:#4b5563;font-size:14px;line-height:1.7;">
          We look forward to helping you bring your vision to life.
        </p>

        <p style="margin:18px 0 0;color:#333;font-size:14px;line-height:1.8;">
          Warm regards,<br>
          <strong style="color:#171717;">Team Expo Brand Wakers</strong>
        </p>
      `;

      await sendEmail({
        email: email.trim(),
        subject: "Thank You for Contacting Expo Brand Wakers!",
        html: emailLayout(customerEmailContent, true),
        includeLogo: true,
      });

      console.log("Customer thank-you email sent to:", email);

    } catch (customerEmailError) {
      console.error(
        "Customer thank-you email failed:",
        customerEmailError.message
      );
    }

    // 4. ADMIN NOTIFICATION EMAIL.
    // Admin gets its own separate layout.
    try {
      if (!process.env.EMAIL_USER) {
        throw new Error("EMAIL_USER is missing from the backend .env file");
      }

      const adminEmailContent = `
        <p style="margin:0 0 8px;color:#ef4f25;font-size:12px;font-weight:bold;letter-spacing:1.5px;">
          NEW WEBSITE LEAD
        </p>

        <h1 style="margin:0 0 18px;color:#171717;font-size:25px;">
          New Inquiry Received
        </h1>

        <p style="margin:0 0 22px;color:#555;font-size:14px;line-height:1.7;">
          A visitor submitted a new inquiry through your website.
          Review the details below.
        </p>

        <div style="background:#f8f8f8;border-left:4px solid #ef4f25;padding:18px;border-radius:4px;margin-bottom:22px;">

          <p style="margin:0 0 12px;font-size:14px;">
            <strong>Name:</strong> ${safeName}
          </p>

          <p style="margin:0 0 12px;font-size:14px;">
            <strong>Customer Email:</strong> ${safeEmail}
          </p>

          <p style="margin:0 0 12px;font-size:14px;">
            <strong>Phone:</strong> ${safePhone}
          </p>

          <p style="margin:0;font-size:14px;">
            <strong>Service:</strong> ${safeService}
          </p>

        </div>

        <h2 style="margin:0 0 10px;color:#171717;font-size:16px;">
          Customer Message
        </h2>

        <div style="padding:16px;background:#fff;border:1px solid #e8e8e8;border-radius:7px;color:#444;font-size:14px;line-height:1.8;word-break:break-word;">
          ${safeMessage}
        </div>

        <p style="margin:22px 0 0;color:#777;font-size:12px;">
          Inquiry ID: ${escapeHtml(inquiry._id)}
        </p>
      `;

      await sendEmail({
        email: process.env.EMAIL_USER.trim(),
        subject: `New Inquiry: ${name} (${service})`,
        html: adminEmailLayout(adminEmailContent),
        includeLogo: true,
      });

      console.log("Admin notification email sent to:", process.env.EMAIL_USER);

    } catch (adminEmailError) {
      console.error(
        "Admin notification email failed:",
        adminEmailError.message
      );
    }

    return res.status(201).json({
      success: true,
      data: inquiry,
      message: "Inquiry submitted successfully!",
    });

  } catch (error) {
    console.error("Create inquiry error:", error);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  createInquiry,
};