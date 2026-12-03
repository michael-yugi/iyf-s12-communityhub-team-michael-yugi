const express = require('express');
const commentsController = require('../controllers/commentsController');
const postsController = require('../controllers/postsController');

const router = express.Router();

router.get('/', postsController.getAllPosts);
router.post('/', postsController.createPost);
router.get('/:postId/comments', commentsController.getComments);
router.post('/:postId/comments', commentsController.createComment);
router.delete(
  '/:postId/comments/:commentId',
  commentsController.deleteComment,
);
router.get('/:id', postsController.getPostById);
router.put('/:id', postsController.updatePost);
router.delete('/:id', postsController.deletePost);
router.post('/:id/like', postsController.likePost);

module.exports = router;
