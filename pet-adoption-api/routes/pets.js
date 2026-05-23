// =============================================
// routes/pets.js - Pet Routes
// =============================================
// Public routes: anyone can view pets
// Protected routes: require a valid JWT token

const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  getAllPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
  markAsAdopted,
} = require("../controllers/petController");

// ── Public Routes (no login needed) ─────────
router.get("/",    getAllPets);   // GET  /api/pets
router.get("/:id", getPetById);  // GET  /api/pets/:id

// ── Protected Routes (login required) ───────
// The `protect` middleware runs first, then the controller
router.post("/",           protect, createPet);     // POST   /api/pets
router.put("/:id",         protect, updatePet);     // PUT    /api/pets/:id
router.delete("/:id",      protect, deletePet);     // DELETE /api/pets/:id
router.patch("/:id/adopt", protect, markAsAdopted); // PATCH  /api/pets/:id/adopt

module.exports = router;
