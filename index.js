import express from "express";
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

import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
} from "./controllers/postController.js";

import { isAuthenticated } from "./middlewares/isAuthinticated.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());

condb();
app.get("/", (req, res) => {
  res.send("backend is running");
});

// User routes
app.post("/user", upload.single("image"), createuser);
app.post("/logeed", logeed);
app.get("/getusers", isAuthenticated, getuser);
app.get("/getuser/:id", isAuthenticated, getuserbyid);
app.delete("/deleteuser/:id", isAuthenticated, deleteuser);
app.put("/edituser/:id", isAuthenticated, upload.single("image"), edituser);
app.get("/profile", isAuthenticated, profile);
app.post("/logout", logout);
app.get("/fetchme", isAuthenticated, fetchme);
app.get("/me", isAuthenticated, getMe);

// Post routes
app.post("/post", isAuthenticated, upload.single("image"), createPost);
app.get("/post", isAuthenticated, getPosts);
app.get("/post/:id", isAuthenticated, getPostById);
app.put("/post/:id", isAuthenticated, upload.single("image"), updatePost);
app.delete("/post/:id", isAuthenticated, deletePost);
app.put("/post/:id/like", isAuthenticated, toggleLike);

// Display uploaded images
app.use("/uploads", express.static("uploads"));

app.listen(8000, () => {
  console.log("Server is running on localhost:8000");
});
