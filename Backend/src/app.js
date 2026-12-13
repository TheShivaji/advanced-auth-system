import express from "express";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import ApiError from "../utils/api-error.js";


const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin: (origin, callback) => {
        const allowedOrigins = [
            process.env.CLIENT_URL,
            "http://localhost:5173",
            "http://localhost:5174",
        ].filter(Boolean);

        if (
            !origin ||
            allowedOrigins.includes(origin) ||
            (process.env.NODE_ENV !== "production" && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin))
        ) {
            callback(null, true);
        } else {
            callback(ApiError.forbidden("Not allowed by CORS"));
        }
    },
    credentials: true,
}));


app.use("/api/auth", authRouter);

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error",
    });
});

export default app;
