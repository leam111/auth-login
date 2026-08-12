// Load environment variables from the .env file
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const verifyToken = require("./middleware/authMiddleware");

// Create the Express app (our server)
const app = express();

// PORT comes from .env, or defaults to 5000 if not set
const PORT = process.env.PORT || 5000;

// --- Middleware (code that runs on every request) ---

// Allow the React frontend (different port) to talk to this backend
app.use(cors());

// Let Express read JSON data sent in request bodies
app.use(express.json());

// --- Routes (URLs the server responds to) ---

// Simple test route: open http://localhost:5000 in your browser
app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

// Auth routes: /api/auth/register and /api/auth/login
app.use("/api/auth", authRoutes);

// Protected test route — only works with a valid JWT token
// Example: GET /api/me with header Authorization: Bearer <token>
app.get("/api/me", verifyToken, (req, res) => {
  res.json({
    message: "You accessed a protected route",
    user: req.user,
  });
});

// Start listening for requests
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
