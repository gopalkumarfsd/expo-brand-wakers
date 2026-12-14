
const path = require("path");
const express = require("express");
const helmet = require("helmet");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const visitorRoutes = require("./routes/visitorRoutes");
const { startFollowUpReminderScheduler } = require("./utils/followUpReminder");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5001;

connectDB().then(startFollowUpReminderScheduler);

app.use(cookieParser());

/* =====================================================
   SECURITY HEADERS
===================================================== */

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  }),
);

/* =====================================================
   CORS SECURITY
===================================================== */


const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3001",
  ...((process.env.FRONTEND_URLS || process.env.FRONTEND_URL)
    ? (process.env.FRONTEND_URLS || process.env.FRONTEND_URL)
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
    : []),
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

/* =====================================================
   REQUEST BODY SECURITY
===================================================== */

app.use(
  express.json({
    limit: "100kb",
  }),
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "100kb",
  }),
);

/* =====================================================
   UPLOADED IMAGES
===================================================== */

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"), {
    maxAge: "30d",
    index: "false",
    dotfiles: "ignore",
  }),
);

/* =====================================================
   EXISTING API ROUTES — PRESERVED
===================================================== */

app.use("/api/inquiries", require("./routes/inquiryRoutes"));

app.use("/api/subscribers", require("./routes/subscriberRoutes"));

app.use("/api/admin", require("./routes/adminRoutes"));

app.use("/api", visitorRoutes); 

app.use("/api/portfolio", require("./routes/portfolioRoutes"));
app.use("/api/gallery", require("./routes/galleryRoutes"));
app.use("/api/country-projects", require("./routes/countryProjectRoutes"));
app.use("/api/content", require("./routes/contentRoutes"));

/* =====================================================
   BASIC ROUTE
===================================================== */

app.get("/", (req, res) => {
  res.send("Expo Brand Wakers API is running smoothly!");
});

/* =====================================================
   ERROR HANDLER
===================================================== */

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      error: "This origin is not allowed.",
    });
  }

  if (err.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      error: "Request body is too large.",
    });
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      error: "Invalid JSON request body.", 
    });
  }

  console.error("API error:", err.message);

  return res.status(500).json({
    success: false,
    error: "An unexpected server error occurred.", 
  });
});

/* =====================================================
   SERVER
===================================================== */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
