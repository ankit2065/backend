import Comment from "../models/commentModel.js";
import Post from "../models/postModel.js";

export const createcomment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { text } = req.body;

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = await Comment.create({
      userId: req.user.id,
      postId: post._id,
      text: text.trim(),
    });

    post.comments.push(comment._id);
    await post.save();

    return res.status(201).json({
      message: "Comment created successfully",
      comment,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server is unavailable" });
  }
};

export const getcomments = async (req, res) => {
  try {
    const { postId } = req.params;
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comments = await Comment.find({ postId })
      .populate("userId", "firstName lastName image")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      message: "Comments fetched successfully",
      comments,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server is unavailable" });
  }
};

export const updatecomment = async (req, res) => {
  try {
    const { text } = req.body;

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only update your own comments",
      });
    }

    comment.text = text.trim();
    await comment.save();

    return res.status(200).json({
      message: "Comment updated successfully",
      comment,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server is unavailable" });
  }
};

export const deletecomment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own comments",
      });
    }

    await Comment.deleteOne({ _id: comment._id });
    await Post.updateOne(
      { _id: comment.postId },
      { $pull: { comments: comment._id } },
    );

    return res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server is unavailable" });
  }
};
