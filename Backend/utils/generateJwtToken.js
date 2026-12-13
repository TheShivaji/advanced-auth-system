import jwt from "jsonwebtoken"
import { User } from "../src/models/user.model.js"
import ApiError from "./api-error.js"

export const generateAccessToken = (res, userId) => {
    const accessToken = jwt.sign({
        id: userId
    }, process.env.JWT_ACCESS_SECRET,
        { expiresIn: "15m" })

    // Set the token in an HTTP-only cookie
    res.cookie("accessToken" , accessToken , {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // Use secure cookies in production
        sameSite: "strict", // Prevent CSRF attacks
        maxAge: 15 * 60 * 1000 // 15 minutes
    })
    
}
export const generateRefreshToken = (res, userId) => {
    const refreshToken = jwt.sign({
        id: userId
    }, process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" })
    res.cookie("refreshToken" , refreshToken , {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // Use secure cookies in production
        sameSite: "strict", // Prevent CSRF attacks
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })
    return refreshToken
}

export const generateNewAccessToken = async(refreshToken) => {
  const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(decoded.id);
  if (!user) {
    throw ApiError.unauthorized("User not found");
  }
  if(user.refreshToken !== refreshToken) {
    throw ApiError.unauthorized("Invalid refresh token");
  }
  
  return user._id;
}

