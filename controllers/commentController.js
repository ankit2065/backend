import Post from "../models/postModel.schema.js"
import Comment from "../models/commentModel.schema.js"

// Create Comment
export const createComment = async (req, res) => {
  try {
    const { postId } = req.params
    const { text } = req.body

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Comment cannot be empty",
      })
    }

    const post = await Post.findById(postId)

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      })
    }

    const comment = await Comment.create({
      userId: req.user.id,
      postId,
      text: text.trim(),
    })

    post.comments.push(comment._id)
    await post.save()

    const populatedComment = await Comment.findById(comment._id).populate(
      "userId",
      "firstName lastName image",
    )

    return res.status(201).json({
      message: "Comment created successfully",
      comment: populatedComment,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Server is unavailable",
    })
  }
}

// Get Comments
export const getComments = async (req, res) => {
  try {
    const { postId } = req.params

    const post = await Post.findById(postId)

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      })
    }

    const comments = await Comment.find({ postId })
      .populate("userId", "firstName lastName image")
      .sort({ createdAt: -1 })

    return res.status(200).json({
      message: "Comments fetched successfully",
      comments,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Server is unavailable",
    })
  }
}

// Update Comment
export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params
    const { text } = req.body

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Comment cannot be empty",
      })
    }

    const comment = await Comment.findById(commentId)

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      })
    }

    if (comment.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You can only update your own comments",
      })
    }

    comment.text = text.trim()
    await comment.save()

    const updatedComment = await Comment.findById(commentId).populate(
      "userId",
      "firstName lastName image",
    )

    return res.status(200).json({
      message: "Comment updated successfully",
      comment: updatedComment,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Server is unavailable",
    })
  }
}

// Delete Comment
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params

    const comment = await Comment.findById(commentId)

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      })
    }

    if (comment.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You can only delete your own comments",
      })
    }

    await Post.findByIdAndUpdate(comment.postId, {
      $pull: { comments: comment._id },
    })

    await comment.deleteOne()

    return res.status(200).json({
      message: "Comment deleted successfully",
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Server is unavailable",
    })
  }
}
