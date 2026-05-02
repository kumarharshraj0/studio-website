const express = require("express");
const { upload } = require("../../helpers/cloudinary");
const {
  uploadProfilePicture,
  resetPassword,
  forgotPassword,
  resetPasswordWithOtp,
} = require("../../controllers/shop/profile-controller");
const { authMiddleware } = require("../../controllers/auth/auth-controller");

const router = express.Router();

router.post("/upload-picture", authMiddleware, upload.single("profilePicture"), uploadProfilePicture);
router.put("/reset-password", authMiddleware, resetPassword);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password-otp", resetPasswordWithOtp);

module.exports = router;
