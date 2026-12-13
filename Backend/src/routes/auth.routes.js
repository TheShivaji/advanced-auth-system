import express from "express";
import {
  login,
  signup,
  verifyOtp,
  logout,
  forgetPass,
  resetPass,
  checkauth,
  refreshToken,
} from "../controllers/authController.js";
import { identify } from "../middleware/identify.js";
import validate from "../middleware/validate.middleware.js";
import {
  RegisterDto,
  LoginDto,
  VerifyOtpDto,
  ForgetPasswordDto,
  ResetPasswordDto,
} from "../validator/user.validate.js";

const authRouter = express.Router();

authRouter.post("/signup", validate(RegisterDto), signup);
authRouter.post("/login", validate(LoginDto), login);
authRouter.get("/check", identify, checkauth);
authRouter.post("/logout", logout);
authRouter.post("/verify-otp", validate(VerifyOtpDto), verifyOtp);
authRouter.post("/forget-password", validate(ForgetPasswordDto), forgetPass);
authRouter.post("/reset-password/:token", validate(ResetPasswordDto), resetPass);
authRouter.get("/refresh-token", refreshToken);

export default authRouter;
