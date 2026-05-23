

const mongoose = require("mongoose");

const PetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Pet name is required"],
      trim: true,
    },

    type: {
      type: String,
      required: [true, "Pet type is required"],
      enum: {
        values: ["dog", "cat", "bird", "rabbit", "hamster", "other"],
        message: "Type must be: dog, cat, bird, rabbit, hamster, or other",
      },
      lowercase: true,
    },

    age: {
      type: Number,
      required: [true, "Pet age is required"],
      min: [0, "Age cannot be negative"],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    imageUrl: {
      type: String,
      default: "", 
    },


    adopted: {
      type: Boolean,
      default: false,
    },

  
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",           
    },
  },
  {
    timestamps: true,       
  }
);

module.exports = mongoose.model("Pet", PetSchema);
