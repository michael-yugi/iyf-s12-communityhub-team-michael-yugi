const express = require('express');
const usersController = require('../controllers/usersController');

const router = express.Router();

router.get('/me', usersController.getCurrentUser);
router.put('/me', usersController.updateCurrentUser);
router.get('/:id/posts', usersController.getUserPosts);

module.exports = router;
