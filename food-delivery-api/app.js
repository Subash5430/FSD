const express = require("express");
const restaurantRoutes = require("./routes/restaurantRoutes");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use("/", restaurantRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("🍔 Food Delivery API is running");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
