const express = require('express');
const router = express.Router();
const { getAllPosts, getPostById, createPost, updatePost, deletePost, likePost, getComments, addComment } = require('../controllers/postsController');
const { validatePost } = require('../middleware/validate');
const requireAuth = require('../middleware/requireAuth');

router.get('/protected', requireAuth, (req, res) => res.json({ message: 'You are authenticated' }));
router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.post('/', validatePost, createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);
router.post('/:id/like', likePost);
router.get('/:id/comments', getComments);
router.post('/:id/comments', addComment);

module.exports = router;
