const express = require('express');
const router = express.Router();

const usersController = require('../controllers/users');

// GET /users/:id/posts
router.get('/users/:id/posts', usersController.getUserPosts);

// POST /users
router.post('/users', usersController.createUser);

// DELETE /users/:id
router.delete('/users/:id', usersController.deleteUser);

module.exports = router;