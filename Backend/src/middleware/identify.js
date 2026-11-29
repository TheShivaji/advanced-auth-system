import jwt from "jsonwebtoken"

export const identify = (req, res, next) => {
    const accesstoken = req.cookies.accessToken || req.headers.authorization?.split(" ")[1];

    if (!accesstoken) {
        return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
    }
    try {
        const decoded = jwt.verify(accesstoken, process.env.JWT_ACCESS_SECRET);
        req.userId = decoded.id;
        next();
    } catch (error) {
        console.log("Error in identify middleware ", error);
        return res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
    }
}
