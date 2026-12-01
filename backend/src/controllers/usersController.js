const Post = require('../models/Post');
const User = require('../models/User');

const getCurrentUser = async (req, res, next) => {
  try {
    const userId = req.user && (req.user.id || req.user._id);
    if (!userId) return res.status(401).json({ error: 'Authentication required' });

    const user = await User.findById(userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json(user);
  } catch (error) {
    if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid user ID' });
    return next(error);
  }
};

const updateCurrentUser = async (req, res, next) => {
  try {
    const userId = req.user && (req.user.id || req.user._id);
    if (!userId) return res.status(401).json({ error: 'Authentication required' });

    const updates = {};
    for (const field of ['username', 'displayName', 'bio', 'avatar']) {
      if (Object.hasOwn(req.body, field)) updates[field] = req.body[field];
    }

    const user = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    }).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json(user);
  } catch (error) {
    if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid user ID' });
    if (error.name === 'ValidationError' || error.code === 11000) {
      return res.status(400).json({ error: 'Invalid profile details' });
    }
    return next(error);
  }
};

const getUserPosts = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('username');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const posts = await Post.find({ author: user.username }).sort({ createdAt: -1 });
    return res.json(posts);
  } catch (error) {
    if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid user ID' });
    return next(error);
  }
};

module.exports = { getCurrentUser, updateCurrentUser, getUserPosts };
