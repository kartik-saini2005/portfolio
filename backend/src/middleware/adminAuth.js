export function adminAuth(req, res, next) {
  const token = req.header("x-admin-token");
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) {
    return res
      .status(500)
      .json({ message: "ADMIN_TOKEN is not configured on the server" });
  }
  if (token !== expected) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

