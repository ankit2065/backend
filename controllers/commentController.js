import Comment from "../models/commentModel.schema.js"
import Post from "../models/postModel.schema.js"

// CREATE COMMENT
export const createcomment = async (req, res) => {
  try {
    const { postId, text } = req.body

    if (!postId || !text) {
      return res.status(400).json({
        message: "Post ID and comment text are required",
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
      text,
    })

    return res.status(201).json({
      message: "Comment created successfully",
      comment,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Server is unavailable",
    })
  }
}

// EDIT COMMENT
export const editComment = async (req, res) => {
  try {
    const { text } = req.body

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Comment text is required",
      })
    }

    const comment = await Comment.findById(req.params.id)

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      })
    }

    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to edit this comment",
      })
    }

    comment.text = text.trim()
    await comment.save()

    return res.status(200).json({
      message: "Comment updated successfully",
      comment,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Server is unavailable",
    })
  }
}

// DELETE COMMENT
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      })
    }

    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to delete this comment",
      })
    }

    await Comment.findByIdAndDelete(req.params.id)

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
