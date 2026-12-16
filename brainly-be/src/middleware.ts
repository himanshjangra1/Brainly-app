
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./config.js";

export const userMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    // 1. Get Authorization header
    const header = req.headers.authorization;

    // 2. Check if header exists and uses Bearer authentication
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            msg: "Authorization token missing"
        });
    }

    // 3. Extract JWT token
    const token = header.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            msg: "Token missing"
        });
    }

    try {
        // 4. Verify JWT
        const decoded = jwt.verify(token, JWT_SECRET);

        // 5. Validate decoded payload
        if (typeof decoded === "string") {
            return res.status(401).json({
                msg: "Invalid token payload"
            });
        }

        // 6. Attach user ID to request
        // @ts-ignore
        req.userId = decoded.id;

        // 7. Continue to next middleware or route
        next();

    } catch (error) {
        return res.status(401).json({
            msg: "Invalid or expired token"
        });
    }
};
