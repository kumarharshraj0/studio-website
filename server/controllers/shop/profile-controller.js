const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const { imageUploadUtil } = require("../../helpers/cloudinary");

// Upload Profile Picture
const uploadProfilePicture = async (req, res) => {
  try {
    const { userId } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ success: false, message: "No image file provided" });
    }

    // Convert buffer to base64 for Cloudinary
    const b64 = Buffer.from(file.buffer).toString("base64");
    const dataURI = `data:${file.mimetype};base64,${b64}`;

    const result = await imageUploadUtil(dataURI);

    const user = await User.findByIdAndUpdate(
      userId,
      { profilePicture: result.secure_url },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "Profile picture updated successfully",
      profilePicture: result.secure_url,
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
        role: user.role,
        profilePicture: user.profilePicture,
      },
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Error uploading profile picture" });
  }
};

// Reset Password (when user is logged in and knows current password)
const resetPassword = async (req, res) => {
  try {
    const { userId, currentPassword, newPassword } = req.body;

    if (!userId || !currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ success: false, message: "New password must be at least 6 characters" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ success: true, message: "Password updated successfully" });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Error resetting password" });
  }
};

// Forgot Password — send OTP to email (using a simple 6-digit token stored in memory for now)
// In production, use a proper email service (Nodemailer/SendGrid) and store tokens in DB
const otpStore = {}; // In-memory: { email: { otp, expiry } }

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if email exists or not for security
      return res.status(200).json({ success: true, message: "If an account with that email exists, a reset OTP has been sent." });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore[email] = { otp, expiry };

    // In a real app, send email here with Nodemailer
    // For demo, we log the OTP to console
    console.log(`🔐 OTP for ${email}: ${otp} (expires in 10 min)`);

    res.status(200).json({
      success: true,
      message: "OTP sent to your email. Check server console for demo OTP.",
      // Only include OTP in dev mode — remove in production
      ...(process.env.NODE_ENV !== "production" && { devOtp: otp }),
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Error sending OTP" });
  }
};

// Verify OTP and set new password
const resetPasswordWithOtp = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    const stored = otpStore[email];
    if (!stored) {
      return res.status(400).json({ success: false, message: "No OTP found. Please request a new one." });
    }

    if (Date.now() > stored.expiry) {
      delete otpStore[email];
      return res.status(400).json({ success: false, message: "OTP has expired. Please request a new one." });
    }

    if (stored.otp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    user.password = hashedPassword;
    await user.save();

    delete otpStore[email]; // Clear OTP after successful use

    res.status(200).json({ success: true, message: "Password reset successfully. Please login with your new password." });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Error resetting password" });
  }
};

module.exports = { uploadProfilePicture, resetPassword, forgotPassword, resetPasswordWithOtp };
