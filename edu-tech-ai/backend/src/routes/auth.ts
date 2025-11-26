import { Router } from "express";
import { loginUser, registerUser } from "../controllers/authController";

export const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
