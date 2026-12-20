import jwt from "jsonwebtoken";

export const isAuthenticated = (req, res, next) => {
  try {
    // Get token from cookie
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Please login first",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, "ankit");
    // Store user information in request
    req.user = decoded;

    // Allow next operation
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
