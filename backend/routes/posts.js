const router = require('express').Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Public feed
router.get('/', async (_req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).lean();
  res.json(posts);
});

// Create post (text or image, at least one)
router.post('/', auth, async (req, res) => {
  try {
    const { text = '', image = '' } = req.body;
    if (!text.trim() && !image.trim())
      return res.status(400).json({ message: 'Post must have text or image' });
    const post = await Post.create({
      user: req.user.id,
      username: req.user.username,
      text,
      image,
    });
    res.json(post);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Toggle like
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    const idx = post.likes.findIndex((l) => l.user.toString() === req.user.id);
    if (idx === -1) post.likes.push({ user: req.user.id, username: req.user.username });
    else post.likes.splice(idx, 1);
    await post.save();
    res.json(post);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Add comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) return res.status(400).json({ message: 'Comment required' });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    post.comments.push({ user: req.user.id, username: req.user.username, text });
    await post.save();
    res.json(post);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;
