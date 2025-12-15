const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

/**
 * 🔹 Middleware 1: Log request time
 */
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[TIME] ${time} | ${req.method} ${req.url}`);
  next();
});

/**
 * 🔹 Middleware 2: Validate API Key
 * API key must be sent in header: x-api-key
 */
app.use((req, res, next) => {
  const apiKey = req.header("x-api-key");

  if (!apiKey || apiKey !== "SECRET123") {
    return res.status(401).json({
      error: "Invalid or missing API key"
    });
  }

  next();
});

/**
 * 🔹 Middleware 3: Add requestId
 */
app.use((req, res, next) => {
  req.requestId = uuidv4();
  next();
});

/**
 * Sample route
 */
app.get("/data", (req, res) => {
  res.json({
    message: "Request successful",
    requestId: req.requestId
  });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
