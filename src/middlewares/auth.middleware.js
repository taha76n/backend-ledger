import jwt from "jsonwebtoken";
import { TokenBlackList } from "../models/tokenBlackList.model";
import { User } from "../models/user.model";

export const authMiddleware = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized: Token missing"
      });
    }

    const blackListedToken = await TokenBlackList.findOne({ token });

    if (blackListedToken) {
      return res.status(401).json({
        message: "Unauthorized: Token revoked"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized: User not found"
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized: Invalid token"
    });
  }
};

export const systemUserAuthMiddleware = (req, res, next) => {
  if (!req.user.systemUser) {
    return res.status(403).json({
      message: "Forbidden: System user required"
    });
  }

  next();
};