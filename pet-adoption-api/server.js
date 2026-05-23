
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.json());

app.use("/api/auth",      require("./routes/auth"));
app.use("/api/pets",      require("./routes/pets"));
app.use("/api/favorites", require("./routes/favorites"));

app.get("/", (req, res) => {
  res.json({ message: "🐾 Pet Adoption API is running!" });
});

app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
