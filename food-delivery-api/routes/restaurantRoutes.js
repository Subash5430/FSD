const express = require("express");
const router = express.Router();
const restaurants = require("../data/restaurants");

/**
 * Route Param Example
 * URL: /restaurant/:id
 */
router.get("/restaurant/:id", (req, res) => {
  const restaurantId = parseInt(req.params.id);

  const restaurant = restaurants.find(r => r.id === restaurantId);

  if (!restaurant) {
    return res.status(404).json({ message: "Restaurant not found" });
  }

  // Dynamically build URL
  const restaurantURL = `${req.protocol}://${req.get("host")}/restaurant/${restaurant.id}`;

  res.json({
    restaurant,
    url: restaurantURL
  });
});

/**
 * Query Params Example
 * URL: /search?city=Hyderabad&rating=4
 */
router.get("/search", (req, res) => {
  const { city, rating } = req.query;

  let result = restaurants;

  if (city) {
    result = result.filter(r => r.city.toLowerCase() === city.toLowerCase());
  }

  if (rating) {
    result = result.filter(r => r.rating >= parseFloat(rating));
  }

  res.json({
    totalResults: result.length,
    restaurants: result
  });
});

module.exports = router;
