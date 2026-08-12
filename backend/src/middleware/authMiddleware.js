const jwt = require("jsonwebtoken");

// Middleware = code that runs BEFORE a protected route.
// It checks: "Did this request include a valid JWT token?"
function verifyToken(req, res, next) {
  try {
    // Frontend will send: Authorization: Bearer <token>
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    // Extract the token part after "Bearer "
    const token = authHeader.split(" ")[1];

    // Verify the token using the same secret from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to the request so later routes can use it
    req.user = decoded;

    // Continue to the actual route
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

module.exports = verifyToken;
