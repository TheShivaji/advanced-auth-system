import Joi from "joi";
import BaseDto from "../dto/base.dto.js";

const emailField = Joi.string().trim().email().lowercase().max(254).required();
const passwordField = Joi.string().trim().min(6).max(64).required();

export class RegisterDto extends BaseDto {
  static schema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
    email: emailField,
    password: passwordField,
  });
}

export class LoginDto extends BaseDto {
  static schema = Joi.object({
    email: emailField,
    password: passwordField,
  });
}

export class VerifyOtpDto extends BaseDto {
  static schema = Joi.object({
    otp: Joi.string().trim().length(6).pattern(/^\d{6}$/).required(),
  });
}

export class ForgetPasswordDto extends BaseDto {
  static schema = Joi.object({
    email: emailField,
  });
}

export class ResetPasswordDto extends BaseDto {
  static schema = Joi.object({
    password: passwordField,
  });
}

export default RegisterDto;
