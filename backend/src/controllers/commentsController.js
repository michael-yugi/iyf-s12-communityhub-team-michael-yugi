const Comment = require('../models/Comment');
const Post = require('../models/Post');

const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).sort({
      createdAt: -1,
    });
    return res.json(comments);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid post ID' });
    }
    return next(error);
  }
};

const createComment = async (req, res, next) => {
  try {
    const { content, author } = req.body;
    const postId = req.params.postId;
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = new Comment({ content, author, post: postId });
    await comment.save();
    return res.status(201).json(comment);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid post ID' });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(({ message }) => message);
      return res.status(400).json({ errors: messages });
    }
    return next(error);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findOneAndDelete({
      _id: req.params.commentId,
      post: req.params.postId,
    });

    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    return res.status(204).send();
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid post or comment ID' });
    }
    return next(error);
  }
};

module.exports = { getComments, createComment, deleteComment };
