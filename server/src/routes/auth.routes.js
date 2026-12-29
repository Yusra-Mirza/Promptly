import express from "express";
import {
  registerUser,
  loginUser,
  refreshAccessToken,
} from "../controllers/auth.controllers.js";
const router = express.Router();
router.post("/login", loginUser);
router.post("/register", registerUser);
router.post("/refresh", refreshAccessToken);