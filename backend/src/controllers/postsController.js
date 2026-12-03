const mongoose = require('mongoose');
const Post = require('../models/Post');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Get all posts, optionally filtering and sorting the results.
const getAllPosts = async (req, res, next) => {
    try {
        const { author, search, sort } = req.query;
        const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
        const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
        const query = {};

        if (author) query.author = new RegExp(escapeRegExp(String(author)), 'i');
        if (search) query.$text = { $search: String(search) };

        let sortOption = { createdAt: -1 };
        if (sort === 'oldest') sortOption = { createdAt: 1 };
        if (sort === 'popular') sortOption = { likes: -1, createdAt: -1 };

        const skip = (page - 1) * limit;
        const [posts, total] = await Promise.all([
            Post.find(query).sort(sortOption).skip(skip).limit(limit),
            Post.countDocuments(query),
        ]);

        res.json({
            posts,
            pagination: { page, limit, total, pages: Math.ceil(total / limit) },
        });
    } catch (error) {
        next(error);
    }
};

// Get one post by its MongoDB ID.
const getPostById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'Invalid post ID' });
        }

        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        return res.json(post);
    } catch (error) {
const Post = require('../models/Post');
const Comment = require('../models/Comment');

// Get all posts
const getAllPosts = async (req, res, next) => {
    try {
        const { author, search, sort, page = 1, limit = 10 } = req.query;
        let query = {};
        if (author) query.author = new RegExp(author, 'i');
        if (search) query.$text = { $search: search };
        let sortOption = { createdAt: -1 };
        if (sort === 'oldest') sortOption = { createdAt: 1 };
        else if (sort === 'popular') sortOption = { likes: -1 };
        const skip = (page - 1) * limit;
        const posts = await Post.find(query).sort(sortOption).skip(skip).limit(parseInt(limit));
        const total = await Post.countDocuments(query);
        res.json({ posts, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
    } catch (error) { next(error); }
};

// Get single post
const getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        res.json(post);
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid post ID' });
        next(error);
    }
};

// Create a post.
const createPost = async (req, res, next) => {
    try {
        const { title, content, author, tags } = req.body;
        const post = await Post.create({ title, content, author, tags });
        return res.status(201).json(post);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ errors: Object.values(error.errors).map(({ message }) => message) });
// Create post
const createPost = async (req, res, next) => {
    try {
        const { title, content, author, tags } = req.body;
        const post = new Post({ title, content, author, tags });
        await post.save();
        res.status(201).json(post);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors: messages });
        }
        next(error);
    }
};

// Update only the fields clients are allowed to edit.
const updatePost = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'Invalid post ID' });
        }

        const updates = {};
        for (const field of ['title', 'content', 'tags']) {
            if (Object.hasOwn(req.body, field)) updates[field] = req.body[field];
        }

        const post = await Post.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true,
        });
        if (!post) return res.status(404).json({ error: 'Post not found' });
        return res.json(post);
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({ error: error.message });
// Update post
const updatePost = async (req, res, next) => {
    try {
        const { title, content, tags } = req.body;
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        if (title !== undefined) post.title = title;
        if (content !== undefined) post.content = content;
        if (tags !== undefined) post.tags = tags;
        await post.save();
        res.json(post);
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid post ID' });
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors: messages });
        }
        next(error);
    }
};

// Delete a post.
const deletePost = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'Invalid post ID' });
        }

        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        return res.status(204).send();
    } catch (error) {
// Delete post
const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        res.status(204).send();
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid post ID' });
        next(error);
    }
};

// Increment a post's like count.
const likePost = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'Invalid post ID' });
        }

        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        await post.like();
        return res.json(post);
    } catch (error) {
// Like post
const likePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        await post.like();
        res.json(post);
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid post ID' });
        next(error);
    }
};

// --- Comments ---
const getComments = async (req, res, next) => {
    try {
        const comments = await Comment.find({ post: req.params.id }).sort({ createdAt: -1 });
        res.json(comments);
    } catch (error) { next(error); }
};

const addComment = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        const content = req.body.content || req.body.text;
        const { author } = req.body;
        const comment = new Comment({ content, author, post: req.params.id });
        await comment.save();
        res.status(201).json(comment);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors: messages });
        }
        if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid post ID' });
        next(error);
    }
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost, likePost };
module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost, likePost, getComments, addComment };
