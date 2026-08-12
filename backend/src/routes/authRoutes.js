const express = require("express");
const { register, login } = require("../controllers/authController");

const router = express.Router();

// POST /api/auth/register  → create a new user
router.post("/register", register);

// POST /api/auth/login     → log in and get a JWT token
router.post("/login", login);

module.exports = router;
