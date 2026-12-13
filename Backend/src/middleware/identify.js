import jwt from "jsonwebtoken";
import ApiError from "../../utils/api-error.js";

export const identify = (req, res, next) => {
    const accesstoken = req.cookies.accessToken || req.headers.authorization?.split(" ")[1];

    if (!accesstoken) {
        return next(ApiError.unauthorized("Unauthorized: No token provided"));
    }
    try {
        const decoded = jwt.verify(accesstoken, process.env.JWT_ACCESS_SECRET);
        req.userId = decoded.id;
        next();
    } catch (error) {
        console.log("Error in identify middleware ", error);
        return next(ApiError.unauthorized("Unauthorized: Invalid token"));
    }
};
