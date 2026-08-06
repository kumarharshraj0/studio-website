const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

//register
const registerUser = async (req, res) => {
  const { userName, email, password } = req.body;

  try {
    const checkUser = await User.findOne({ email });
    if (checkUser)
      return res.json({
        success: false,
        message: "User Already exists with the same email! Please try again",
      });

    const hashPassword = await bcrypt.hash(password, 12);
    const newUser = new User({
      userName,
      email,
      password: hashPassword,
    });

    await newUser.save();
    res.status(200).json({
      success: true,
      message: "Registration successful",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};

//login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const checkUser = await User.findOne({ email });
    if (!checkUser)
      return res.json({
        success: false,
        message: "User doesn't exists! Please register first",
      });

    const checkPasswordMatch = await bcrypt.compare(
      password,
      checkUser.password
    );
    if (!checkPasswordMatch)
      return res.json({
        success: false,
        message: "Incorrect password! Please try again",
      });

    const payload = {
      id: checkUser._id,
      role: checkUser.role,
      email: checkUser.email,
      userName: checkUser.userName,
    };

    // Short-lived access token
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });

    // Long-lived refresh token
    const refreshToken = jwt.sign(
      { id: checkUser._id },
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET + "_refresh",
      { expiresIn: "7d" }
    );

    res
      .cookie("token", accessToken, { httpOnly: true, secure: false, maxAge: 15 * 60 * 1000 })
      .cookie("refreshToken", refreshToken, { httpOnly: true, secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 })
      .json({
        success: true,
        message: "Logged in successfully",
        user: {
          email: checkUser.email,
          role: checkUser.role,
          id: checkUser._id,
          userName: checkUser.userName,
        },
      });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};

//google login
const googleLogin = async (req, res) => {
  const { email, userName, googleId, profilePicture } = req.body;

  try {
    let user = await User.findOne({ email });

    if (!user) {
      // Create user if they don't exist
      const generatedPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
      const hashPassword = await bcrypt.hash(generatedPassword, 12);
      
      user = new User({
        userName,
        email,
        password: hashPassword,
        profilePicture
      });

      await user.save();
    }

    const payload = {
      id: user._id,
      role: user.role,
      email: user.email,
      userName: user.userName,
    };

    // Short-lived access token
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });

    // Long-lived refresh token
    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET + "_refresh",
      { expiresIn: "7d" }
    );

    res
      .cookie("token", accessToken, { httpOnly: true, secure: false, maxAge: 15 * 60 * 1000 })
      .cookie("refreshToken", refreshToken, { httpOnly: true, secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 })
      .json({
        success: true,
        message: "Logged in successfully",
        user: {
          email: user.email,
          role: user.role,
          id: user._id,
          userName: user.userName,
          profilePicture: user.profilePicture
        },
      });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};

//logout
const logoutUser = (req, res) => {
  res
    .clearCookie("token")
    .clearCookie("refreshToken")
    .json({
      success: true,
      message: "Logged out successfully!",
    });
};

// refresh token
const refreshToken = async (req, res) => {
  const token = req.cookies.refreshToken;

  if (!token) {
    return res.status(401).json({ success: false, message: "No refresh token" });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET + "_refresh"
    );

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    const newAccessToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
        userName: user.userName,
      },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res
      .cookie("token", newAccessToken, { httpOnly: true, secure: false, maxAge: 15 * 60 * 1000 })
      .json({ success: true, message: "Token refreshed" });
  } catch (e) {
    res
      .clearCookie("token")
      .clearCookie("refreshToken")
      .status(401)
      .json({ success: false, message: "Invalid refresh token" });
  }
};

//auth middleware
const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token)
    return res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });
  }
};

module.exports = { registerUser, loginUser, googleLogin, logoutUser, authMiddleware, refreshToken };
