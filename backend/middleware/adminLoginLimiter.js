const rateLimit = require("express-rate-limit");

const adminLoginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,

  max: 5,

  standardHeaders: true,
  legacyHeaders: false,

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      error: "Too many login attempts. Please try again after 10 minutes or restart the backend during local development.",
    });
  },
});

module.exports = adminLoginLimiter;
