const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUser,
  verifyEmail,
} = require("../controllers/authControllers");
const { protect } = require("../middlewares/authMiddleware");
const { admin } = require("../middlewares/adminMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", protect, admin, getUser);
router.post("/verify-email", verifyEmail);

module.exports = router;
