
const jwt = require("jsonwebtoken");

const adminAuth = (req, res, next) => {
  try {
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      console.error("JWT_SECRET missing in .env");

      return res.status(500).json({
        success: false,
        error: "Authentication server configuration error",
      });
    }

    // Read token from the HTTP-only cookie first.
    // Fall back to Bearer token for existing frontend requests.
    const authHeader = req.headers.authorization;

    const token =
      req.cookies?.adminToken ||
      (authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : null);

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Authentication required. Please login.",
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ["HS256"],
    });

    if (decoded.role !== "admin" || !decoded.username) {
      return res.status(403).json({
        success: false,
        error: "Admin access required",
      });
    }

    req.admin = {
      username: decoded.username,
      role: decoded.role,
    };

    return next();
  } catch (error) {
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        error: "Invalid or expired token. Please login again.",
      });
    }

    console.error("Admin authentication error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Authentication failed",
    });
  }
};

module.exports = adminAuth;
