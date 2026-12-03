const nodemailer = require("nodemailer");
const path = require("path");
const fs = require("fs");

const LOGO_CID = "expoBrandWakersLogo";

const sendEmail = async ({ email, subject, html, includeLogo = false }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Expo Brand Wakers" <${process.env.EMAIL_USER}>`,
      to: email,
      subject,
      html,
    };

    if (includeLogo) {
      const logoPath = path.resolve(
        __dirname,
        "../../src/assets/Logo Coloured.png"
      );

      if (!fs.existsSync(logoPath)) {
        throw new Error(`Email logo not found: ${logoPath}`);
      }

      if (!html.includes(`cid:${LOGO_CID}`)) {
        throw new Error(`Email HTML is missing cid:${LOGO_CID}`);
      }

      mailOptions.attachments = [
        {
          filename: "expo-brand-wakers-logo.png",
          content: fs.readFileSync(logoPath),
          contentType: "image/png",
          contentDisposition: "inline",
          cid: LOGO_CID,
          headers: {
            "X-Attachment-Id": LOGO_CID,
          },
        },
      ];
    }

    const info = await transporter.sendMail(mailOptions);

    console.log("Email sent successfully:", info.messageId);
    console.log("Email recipient accepted:", info.accepted);
    console.log("Inline logo enabled:", includeLogo);

    return info;
  } catch (error) {
    console.error("sendEmail error:", error.message);
    throw error;
  }
};

module.exports = sendEmail;