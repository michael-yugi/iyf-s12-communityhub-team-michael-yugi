const express = require('express');
const router = express.Router();
<<<<<<< HEAD
const { getAllPosts, getPostById, createPost, updatePost, deletePost, likePost, getComments, addComment } = require('../controllers/postsController');
=======
const postsController = require('../controllers/postsController');
const { validatePost } = require('../middleware/validate');

router.get('/', postsController.getAllPosts);
router.get('/:id', postsController.getPostById);
router.post('/', validatePost, postsController.createPost);
router.put('/:id', postsController.updatePost);
router.delete('/:id', postsController.deletePost);
const { getAllPosts, getPostById, createPost, updatePost, deletePost, getComments, addComment } = require('../controllers/postsController');
>>>>>>> origin/main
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
