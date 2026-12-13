// all This commemted is for my review purpose only, I will remove it later
import bcryptjs from "bcryptjs"
import { User } from "../models/user.model.js"
import { generateAccessToken, generateRefreshToken, generateNewAccessToken } from "../../utils/generateJwtToken.js"
import { sendPasswordResetConfirmationEmail, sendVerificationEmail, sendWelcomeEmail, sendPasswordResetEmail } from "../mailtrap/email.js"
import crypto from "crypto"
import ApiError from "../../utils/api-error.js"
import ApiResponse from "../../utils/api-response.js"

const sanitizeUser = (user) => ({
  ...user._doc,
  password: undefined,
});

export const signup = async (req, res) => {
  const { email, password, name } = req.body
  if (!email || !password || !name) {
    throw ApiError.badRequest("Please provide all the fields")
  }

  const isAlreadyUser = await User.findOne({ email })
  if (isAlreadyUser) {
    throw ApiError.conflict("User already exists")
  }

  const hash = await bcryptjs.hash(password, 10)
  const verificationToken = Math.floor(100000 + Math.random() * 900000).toString()
  console.log("Verification Token:", verificationToken); // Log the verification token for debugging

  const user = new User({
    email,
    password: hash,
    name,

    // Verification token and its expiry time for email verification
    verificationToken: verificationToken,
    verificationTokenExpiredAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
  })
  generateAccessToken(res, user._id)
  const refreshToken = generateRefreshToken(res, user._id)
  user.refreshToken = refreshToken
  await user.save()
  await sendVerificationEmail(user.email, verificationToken)

  //password is set to undefined to avoid sending it in the response because we don't want to expose the hashed password to the client. Even though it's hashed, it's a good security practice to not include it in the response.
  return ApiResponse.created(res, "User created successfully", {
    user: sanitizeUser(user)
  })
}

// The login function is responsible for authenticating a user. It checks if the provided email and password match a user in the database. If the credentials are valid, it generates a JWT token, updates the user's last login time, and returns a success response with the user data (excluding the password). If the credentials are invalid or if there's an error during the process, it returns an appropriate error response.
export const login = async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    throw ApiError.badRequest("Please provide email and password")
  }

  const user = await User.findOne({ email })
  if (!user) {
    throw ApiError.unauthorized("Invalid credentials")
  }
  const isMatch = await bcryptjs.compare(password, user.password)
  if (!isMatch) {
    throw ApiError.unauthorized("Invalid credentials")
  }

  generateAccessToken(res, user._id)
  const refreshToken = generateRefreshToken(res, user._id)
  user.refreshToken = refreshToken
  user.lastlogin = Date.now()
  await user.save()

  return ApiResponse.ok(res, "User logged in successfully", {
    user: sanitizeUser(user)
  })
}

// The verifyOtp function is responsible for verifying the OTP (One-Time Password) sent to the user's email during the signup process. It checks if the provided OTP matches a user in the database and if the OTP has not expired. If the OTP is valid, it marks the user's email as verified, clears the verification token and its expiry time, and sends a welcome email to the user. Finally, it returns a success response. If the OTP is invalid or expired, or if there's an error during the process, it returns an appropriate error response.
export const verifyOtp = async (req, res) => {
  const { otp } = req.body;
  if (!otp) {
    throw ApiError.badRequest("OTP is required");
  }

  const user = await User.findOne({
    verificationToken: otp,
    verificationTokenExpiredAt: { $gt: Date.now() }
  });
  console.log(user);

  // Agar user nahi mila ya OTP expire ho gaya
  if (!user) {
    throw ApiError.badRequest("Invalid or expired OTP");
  }

  await sendWelcomeEmail(user.email, user.name)
  user.isVerified = true;
  user.verificationToken = undefined;
  user.verificationTokenExpiredAt = undefined;
  await user.save();

  return ApiResponse.ok(res, "OTP verified successfully", {
    user: sanitizeUser(user)
  });
}

export const logout = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (token) {
    await User.findOneAndUpdate(
      { refreshToken: token },
      { $unset: { refreshToken: 1 } }
    );
  }

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict"
  };

  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);

  return ApiResponse.ok(res, "User logged out successfully");
}

// The forgetPass function is responsible for initiating the password reset process. It takes an email from the request body, checks if a user with that email exists, and if so, generates a password reset token and its expiry time. It then saves this information to the user's record in the database and sends a password reset email to the user with a link containing the reset token. If the user is not found or if there's an error during the process, it returns an appropriate error response.
export const forgetPass = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    throw ApiError.badRequest("Email is required");
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw ApiError.notFound("User not found");
  }

  // Generate reset token
  const resetToken = crypto.randomBytes(20).toString("hex");
  const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000; // 1 hour
  console.log("Reset Token:", resetToken); // Log the reset token for debugging
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpiredAt = resetTokenExpiresAt;

  await user.save();

  // send email
  await sendPasswordResetEmail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetToken}`);

  return ApiResponse.ok(res, "Password reset link sent to your email");
};

export const resetPass = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  if (!password) {
    throw ApiError.badRequest("Password is required");
  }

  const user = await User.findOne({
    resetPasswordToken: token.trim(),
    resetPasswordExpiredAt: { $gt: new Date() },
  });
  if (!user) {
    throw ApiError.badRequest("Invalid or expired reset token");
  }

  // update password
  const hashedPassword = await bcryptjs.hash(password, 10);

  user.password = hashedPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpiredAt = undefined;
  await user.save();

  await sendPasswordResetConfirmationEmail(user.email);

  return ApiResponse.ok(res, "Password reset successful");
};

export const checkauth = async (req, res) => {
  const user = await User.findById(req.userId)
  if (!user) {
    throw ApiError.notFound("User not found");
  }

  return ApiResponse.ok(res, "User is authenticated", {
    user: sanitizeUser(user)
  });
}

export const refreshToken = async (req, res) => {
  const token = req.cookies.refreshToken || req.headers.authorization?.split(" ")[1];
  if (!token) {
    throw ApiError.unauthorized("Unauthorized: No refresh token provided");
  }

  const userId = await generateNewAccessToken(token);

  generateAccessToken(res, userId);
  return ApiResponse.ok(res, "Access token refreshed successfully");
}
