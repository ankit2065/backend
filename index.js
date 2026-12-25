import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import "dotenv/config"

import { condb } from "./configs/db.js"
import { upload } from "./middlewares/multer.js"
import { isAuthenticated } from "./middlewares/isAuthinticated.js"

// User Controllers
import {
  createuser,
  getuser,
  deleteuser,
  edituser,
  getuserbyid,
  logeed,
  profile,
  logout,
  fetchme,
  getMe,
} from "./controllers/usercontroller.js";

import { condb } from "./configs/db.js";
import cors from "cors";
import { upload } from "./middlewares/multer.js";
import cookieParser from "cookie-parser";
import 'dotenv/config'

// Post Controllers
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
} from "./controllers/postController.js"

// Comment Controllers
import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "./controllers/commentController.js"

const app = express()

// Middleware
app.use(express.json())

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
)

app.use(cookieParser())

// Database Connection
condb()

// Home Route
app.get("/", (req, res) => {
  res.send("Backend is running successfully")
})

// USER ROUTES

app.post("/user", upload.single("image"), createuser)
app.post("/logeed", logeed)

app.get("/getusers", isAuthenticated, getuser)
app.get("/getuser/:id", isAuthenticated, getuserbyid)

app.delete("/deleteuser/:id", isAuthenticated, deleteuser)
app.put("/edituser/:id", isAuthenticated, edituser)

app.get("/profile", isAuthenticated, profile)
app.post("/logout", logout)
app.get("/fetchme", isAuthenticated, fetchme)

// POST ROUTES

app.post("/post", isAuthenticated, upload.single("image"), createPost)

app.get("/post", isAuthenticated, getPosts)
app.get("/post/:id", isAuthenticated, getPostById)

app.put("/post/:id", isAuthenticated, upload.single("image"), updatePost)

app.delete("/post/:id", isAuthenticated, deletePost)

app.put("/post/:id/like", isAuthenticated, toggleLike)

// COMMENT ROUTES

app.post("/post/:postId/comments", isAuthenticated, createComment)

app.get("/post/:postId/comments", getComments)

app.put("/post/comment/:commentId", isAuthenticated, updateComment)

app.delete("/post/comment/:commentId", isAuthenticated, deleteComment)

// STATIC FILES

app.use("/uploads", express.static("uploads"))

// SERVER

const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
