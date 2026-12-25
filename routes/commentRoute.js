import express from "express"

import {
  createcomment,
  editComment,
  deleteComment,
} from "../controllers/commentController.js"

import { isAuthenticated } from "../middlewares/isAuthinticated.js"

const router = express.Router()

// CREATE COMMENT
router.post("/", isAuthenticated, createcomment)

// EDIT COMMENT
router.put("/:id", isAuthenticated, editComment)

// DELETE COMMENT
router.delete("/:id", isAuthenticated, deleteComment)

export default router
