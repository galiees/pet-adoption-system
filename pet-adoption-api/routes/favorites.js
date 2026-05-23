// =============================================
// routes/favorites.js - Favorites Routes
// =============================================
// All favorites routes are protected (require login)

const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { toggleFavorite, getFavorites } = require("../controllers/favoriteController");

// All routes here require a logged-in user
router.use(protect); // applies protect middleware to ALL routes below

// POST /api/favorites/:petId → Add or remove a pet from favorites
router.post("/:petId", toggleFavorite);

// GET  /api/favorites → Get all my favorited pets
router.get("/", getFavorites);

module.exports = router;
