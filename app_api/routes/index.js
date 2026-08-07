const express = require("express");
const router = express.Router();

// This is where we import controllers we will route
const tripsController = require("../controllers/trips");

// define route for our trips endpoint
router.route("/trips").get(tripsController.tripsList);

// Get method routers tripsFindByCode - requires parameter
router.route("/trips/:tripscode").get(tripsController.tripsFindByCode);

module.exports = router;
