import express from "express";
import 'dotenv/config'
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

import dns from "dns"
import { condb } from "./configs/db.js";
import cors from "cors";
import { upload, uploadsDirectory } from "./middlewares/multer.js";
import cookieParser from "cookie-parser";

// Post Controllers
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
} from "./controllers/postController.js"

import { isAuthenticated } from "./middlewares/isAuthinticated.js";
import { toggleReaction } from "./controllers/reactionController.js";
import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "./controllers/commentController.js";

const app = express()

dns.setServers(["8.8.8.8"])
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());

condb();

// User routes
app.post("/user", upload.single("image"), createuser);
app.post("/logeed", logeed);
app.get("/getusers", isAuthenticated, getuser);
app.get("/getuser/:id", isAuthenticated, getuserbyid);
app.delete("/deleteuser/:id", isAuthenticated, deleteuser);
app.put("/edituser/:id", isAuthenticated, edituser);
app.get("/profile", isAuthenticated, profile);
app.post("/logout", logout);
app.get("/fetchme", isAuthenticated, fetchme);

// Post routes
app.post("/post", isAuthenticated, upload.single("image"), createPost);
app.get("/post", isAuthenticated, getPosts);
app.get("/post/:id", isAuthenticated, getPostById);
app.put("/post/:id", isAuthenticated, upload.single("image"), updatePost);
app.delete("/post/:id", isAuthenticated, deletePost);
app.put("/post/:id/like", isAuthenticated, toggleLike);
app.put("/post/:id/react",isAuthenticated,toggleReaction)

// Comment routes
app.post("/post/:postId/comments", isAuthenticated, createComment);
app.get("/post/:postId/comments", isAuthenticated, getComments);
app.put("/post/comment/:commentId", isAuthenticated, updateComment);
app.delete("/post/comment/:commentId", isAuthenticated, deleteComment);

// Display uploaded images
app.use("/uploads", express.static(uploadsDirectory));

app.listen(8000, () => {
  console.log("Server is running on localhost:8000");
});
