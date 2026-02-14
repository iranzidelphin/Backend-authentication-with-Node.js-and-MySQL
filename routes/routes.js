import express from "express";
import { userregister, userlogin } from "../usercontroller.js";

const router = express.Router();

// Health check - test first to verify server is running (GET request)
router.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// register user
router.post("/register", userregister);

// login user
router.post("/login", userlogin);

export default router;

