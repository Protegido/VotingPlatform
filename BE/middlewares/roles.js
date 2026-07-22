// Generic role gate. Must run AFTER `protect`, since it relies on req.user.
// Usage: router.post("/", protect, authorize("admin", "organizers"), handler)
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. This action is restricted to: ${allowedRoles.join(", ")}`,
      });
    }
    next();
  };
};

export { authorize };
