// =============================================
// controllers/petController.js
// =============================================
// Handles all pet-related operations:
// list, view, create, update, delete, adopt.

const Pet = require("../models/Pet");

// ── GET /api/pets ───────────────────────────
// Returns all pets. Supports optional query filters.
// Example: GET /api/pets?type=dog&adopted=false
const getAllPets = async (req, res) => {
  try {
    // Build a filter object from query parameters
    const filter = {};
    if (req.query.type)    filter.type    = req.query.type;
    if (req.query.adopted) filter.adopted = req.query.adopted === "true";

    // Find pets and populate owner info (username only)
    const pets = await Pet.find(filter)
      .populate("owner", "username email") // replace ObjectId with user data
      .sort({ createdAt: -1 });            // newest first

    res.status(200).json({
      success: true,
      count: pets.length,
      data: pets,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch pets." });
  }
};

// ── GET /api/pets/:id ───────────────────────
// Returns a single pet by its MongoDB ID
const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id).populate("owner", "username email");

    if (!pet) {
      return res.status(404).json({ success: false, message: "Pet not found." });
    }

    res.status(200).json({ success: true, data: pet });
  } catch (error) {
    // If the ID format is wrong, Mongoose throws a CastError
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid pet ID." });
    }
    res.status(500).json({ success: false, message: "Failed to fetch pet." });
  }
};

// ── POST /api/pets ──────────────────────────
// Creates a new pet listing (requires login)
const createPet = async (req, res) => {
  try {
    const { name, type, age, description, imageUrl } = req.body;

    // req.user is set by the auth middleware
    const pet = await Pet.create({
      name,
      type,
      age,
      description,
      imageUrl,
      owner: req.user._id, // attach the logged-in user as the owner
    });

    res.status(201).json({
      success: true,
      message: "Pet added successfully!",
      data: pet,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: "Failed to create pet." });
  }
};

// ── PUT /api/pets/:id ───────────────────────
// Updates a pet — only the owner can do this
const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ success: false, message: "Pet not found." });
    }

    // Authorization check: only the owner can edit this pet
    // pet.owner is an ObjectId, so we convert both sides to strings to compare
    if (pet.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to edit this pet.",
      });
    }

    // Update allowed fields only
    const { name, type, age, description, imageUrl } = req.body;

    // runValidators: true ensures the schema rules are checked on update too
    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.id,
      { name, type, age, description, imageUrl },
      { new: true, runValidators: true } // new: true returns the updated document
    );

    res.status(200).json({
      success: true,
      message: "Pet updated successfully!",
      data: updatedPet,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid pet ID." });
    }
    res.status(500).json({ success: false, message: "Failed to update pet." });
  }
};

// ── DELETE /api/pets/:id ────────────────────
// Deletes a pet — only the owner can do this
const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ success: false, message: "Pet not found." });
    }

    // Authorization check
    if (pet.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this pet.",
      });
    }

    await Pet.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Pet deleted successfully.",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid pet ID." });
    }
    res.status(500).json({ success: false, message: "Failed to delete pet." });
  }
};

// ── PATCH /api/pets/:id/adopt ───────────────
// Marks a pet as adopted — only the owner can do this
const markAsAdopted = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ success: false, message: "Pet not found." });
    }

    // Only the owner can mark their own pet as adopted
    if (pet.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Only the owner can mark this pet as adopted.",
      });
    }

    if (pet.adopted) {
      return res.status(400).json({
        success: false,
        message: "This pet is already marked as adopted.",
      });
    }

    pet.adopted = true;
    await pet.save();

    res.status(200).json({
      success: true,
      message: "🎉 Pet marked as adopted!",
      data: pet,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update adoption status." });
  }
};

module.exports = { getAllPets, getPetById, createPet, updatePet, deletePet, markAsAdopted };
