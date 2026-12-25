import express from "express";
import { createPost, getPosts } from "../controllers/postController.js";
import { isAuthenticated } from "../middlewares/isAuthinticated.js";
import { upload } from "../middlewares/multer.js";
import { toggleReaction } from "../controllers/reactionController.js";

import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js"

import { isAuthenticated } from "../middlewares/isAuthinticated.js"
import { upload } from "../middlewares/multer.js"

const router = express.Router()

// Post Routes
router.post("/", isAuthenticated, upload.single("image"), createPost)
router.get("/", getPosts)
router.delete("/:postId", isAuthenticated, deletePost)

// Comment Routes
router.post("/:postId/comments", isAuthenticated, createComment)
router.get("/:postId/comments", getComments)
router.put("/comment/:commentId", isAuthenticated, updateComment)
router.delete("/comment/:commentId", isAuthenticated, deleteComment)

export default router
