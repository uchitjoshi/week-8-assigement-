// Uchit Joshi

import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

// Create a router for authentication routes.
const router = express.Router();

// Handle user registration.
router.post("/register", registerUser);

// Handle user login.
router.post("/login", loginUser);

// Export the authentication router.
export default router;