// =============================================
// config/db.js - MongoDB Connection
// =============================================
// This module connects to MongoDB using Mongoose.
// It is called once when the server starts.

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Connect to the URI defined in .env
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    // Exit the process with failure if DB can't connect
    process.exit(1);
  }
};

module.exports = connectDB;
