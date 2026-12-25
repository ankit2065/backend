import express from "express";
import { createPost, getPosts } from "../controllers/postController.js";
import { isAuthenticated } from "../middlewares/isAuthinticated.js";
import { upload } from "../middlewares/multer.js";
import { toggleReaction } from "../controllers/reactionController.js";

const router = express.Router();

// Create Post
router.post("/", isAuthenticated, upload.single("image"), createPost);

// Get All Posts
router.get("/", getPosts);

export default router;
