// =============================================
// controllers/favoriteController.js
// =============================================
// Handles saving and retrieving favorite pets.

const Favorite = require("../models/Favorite");
const Pet = require("../models/Pet");

// ── POST /api/favorites/:petId ──────────────
// Saves a pet to the logged-in user's favorites.
// If already favorited, removes it (toggle behavior).
const toggleFavorite = async (req, res) => {
  try {
    const { petId } = req.params;

    // Make sure the pet actually exists
    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({ success: false, message: "Pet not found." });
    }

    // Check if this user already favorited this pet
    const existing = await Favorite.findOne({ user: req.user._id, pet: petId });

    if (existing) {
      // Already favorited — remove it (un-favorite)
      await Favorite.findByIdAndDelete(existing._id);
      return res.status(200).json({
        success: true,
        message: "Pet removed from favorites.",
        favorited: false,
      });
    }

    // Not favorited yet — add it
    const favorite = await Favorite.create({
      user: req.user._id,
      pet: petId,
    });

    res.status(201).json({
      success: true,
      message: "Pet added to favorites! ❤️",
      favorited: true,
      data: favorite,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid pet ID." });
    }
    res.status(500).json({ success: false, message: "Failed to update favorites." });
  }
};

// ── GET /api/favorites ──────────────────────
// Returns all pets the logged-in user has favorited
const getFavorites = async (req, res) => {
  try {
    // Find all favorites for this user, and populate the pet details
    const favorites = await Favorite.find({ user: req.user._id })
      .populate({
        path: "pet",
        populate: { path: "owner", select: "username email" }, // nested populate
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: favorites.length,
      data: favorites,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch favorites." });
  }
};

module.exports = { toggleFavorite, getFavorites };
