import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET_KEY || "dev_jwt_secret";

const hasAdminAccess = (user) => {
  const role = user?.role?.toLowerCase();
  const mainrole = user?.mainrole?.toLowerCase();

  return role === "admin" || mainrole === "admin" || mainrole === "superadmin";
};

export const isAuth = async (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token)
      return res.status(403).json({
        message: "Please Login",
      });

    const decodedData = jwt.verify(token, JWT_SECRET);

    const user = await User.findById(decodedData._id);

    if (!user) {
      return res.status(401).json({
        message: "User not found. Please login again",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    res.status(401).json({
      message: "Login First",
    });
  }
};

export const isAdmin = (req, res, next) => {
  try {
    if (!hasAdminAccess(req.user))
      return res.status(403).json({
        message: "You are not admin",
      });

    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
