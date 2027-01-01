const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Middleware to protect routes - verify JWT and attach user to request
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user by ID from token payload, exclude password.
    // .lean() does not include Mongoose's virtual `id`, so normalize it
    // for controllers that still read req.user.id.
    const user = await User.findById(decoded.id).select("-password").lean();

    if (!user) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    // Attach user to request object
    req.user = {
      ...user,
      id: user._id.toString(),
    };

    next();
  } catch (err) {
    // Only a bad token means signed out. A database error, such as one during a
    // cold start, must not make the client drop a valid session.
    if (!(err instanceof jwt.JsonWebTokenError)) return next(err);
    res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
};

// Public routes that tailor the response to the viewer: attaches the user when
// a token is sent, and treats the request as signed out when it is not.
const optionalAuth = (req, res, next) =>
  req.headers.authorization ? protect(req, res, next) : next();

module.exports = { protect, optionalAuth };
