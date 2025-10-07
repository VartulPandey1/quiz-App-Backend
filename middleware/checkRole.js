// Middleware to check role
const User = require("../models/user");

function checkRole(roles) {
  return async (req, res, next) => {
    try {
      const { username } = req.body; // or wherever you pass user identity
      if (!username) {
        return res.status(401).json({ error: "No user info" });
      }
      const user = await User.findOne({ username });
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      if (!roles.includes(user.role)) {
        return res.status(403).json({ error: "Forbidden: insufficient rights" });
      }
      // attach user
      req.user = user;
      next();
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  };
}

module.exports = checkRole;
