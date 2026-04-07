const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const {
    createPost,
    getPosts,
    updatePost,
    deletePost
} = require('../controllers/postController');

router.post('/', auth, upload.single('image'), createPost);
router.get('/', auth, getPosts);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);

module.exports = router;