import mongoose from "mongoose";
import asyncHandler from "express-async-handler";
import User from "../models/user.models.js";
import generateToken from "../utils/generateToken.js";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
const { JsonWebTokenError } = jwt;

//api/user?search=yusra
const allUsers = asyncHandler(async (req, res) => {
  const keyword = req.query.search
    ? {
        $or: [
          { name: { $regex: req.query.search, $options: "i" } },
          { email: { $regex: req.query.search, $options: "i" } },
        ],
      }
    : {};
  const users = await User.find(keyword).find({ _id: { $ne: req.user._id } });
  res.send(users);
});
export { registerUser, authUser, refreshAccessToken, allUsers };
