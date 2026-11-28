const express = require('express');
const router = express.Router();
const { getAllPosts, createPost } = require('../controllers/postsController');
const { validatePost } = require('../middleware/validate');
const requireAuth = require('../middleware/requireAuth');

router.get('/', getAllPosts);
router.post('/', validatePost, createPost);
router.get('/protected', requireAuth, (req, res) => res.json({ message: 'You are authenticated' }));

module.exports = router;
