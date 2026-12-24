import Post from "../models/postModel.schema.js";
import Comment from "../models/commentModel.schema.js";

export const createPost = async (req, res) => {
  try {
    const { description } = req.body;
    const image = req.file?.filename;

    if (!description && !image) {
      return res.status(400).json({
        message: "Description or image is required",
      });
    }

    const post = await Post.create({
      userId: req.user.id,
      description,
      image,
    });

    return res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server is unavailable",
    });
  }
};

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("userId", "firstName lastName image")
      .populate({
        path: "comments",
        populate: { path: "userId", select: "firstName lastName image" },
      })
      .sort({ createdAt: -1 }); // shows the data or first data at first

    const validPosts = posts.filter((post) => post.userId !== null);

    return res.status(200).json({
      message: "Posts fetched successfully",
      posts: validPosts,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server is unavailable",
    });
  }
};

export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("userId", "firstName lastName image")
      .populate({
        path: "comments",
        populate: { path: "userId", select: "firstName lastName image" },
      });

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    return res.status(200).json({
      message: "Post fetched successfully",
      post,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server is unavailable",
    });
  }
};

export const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only update your own posts",
      });
    }

    if (req.body.description !== undefined) {
      post.description = req.body.description;
    }
    if (req.file) {
      post.image = req.file.filename;
    }

    await post.save();
    await post.populate("userId", "firstName lastName image");

    return res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server is unavailable",
    });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own posts",
      });
    }

    await Comment.deleteMany({ postId: post._id });
    await post.deleteOne();

    return res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server is unavailable",
    });
  }
};

export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const userId = req.user.id;
    const alreadyLiked = post.likes.some(
      (likedBy) => likedBy.toString() === userId,
    );

    if (alreadyLiked) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    await post.populate("userId", "firstName lastName image");

    return res.status(200).json({
      message: alreadyLiked ? "Post unliked" : "Post liked",
      post,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server is unavailable",
    });
  }
};
