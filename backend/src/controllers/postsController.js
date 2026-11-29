const store = require('../data/store');

const getAllPosts = (req, res) => {
  res.json(store.posts);
};

const getPostById = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  const post = store.posts.find((p) => p.id === id);

  if (!post) {
    const err = new Error('Post not found');
    err.statusCode = 404;
    return next(err);
  }

  const { author, search, sort, page = 1, limit = 10 } = req.query;
  let result = [...store.posts];
  if (author) result = result.filter(p => p.author.toLowerCase().includes(author.toLowerCase()));
  if (search) result = result.filter(p => (p.title + ' ' + p.content).toLowerCase().includes(search.toLowerCase()));
  if (sort === 'newest') result.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (sort === 'popular') result.sort((a,b) => b.likes - a.likes);
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const start = (pageNum - 1) * limitNum;
  res.json({ total: result.length, page: pageNum, limit: limitNum, posts: result.slice(start, start + limitNum) });
};

const getPostById = (req, res) => {
  const post = store.posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
};

const createPost = (req, res) => {
  const { title, content, author } = req.body;

  const newPost = {
    id: store.nextPostId++,
    title: title.trim(),
    content: content.trim(),
    author: author.trim(),
    createdAt: new Date().toISOString(),
    likes: 0,
  };

  const newPost = { id: Date.now(), title, content, author, likes: 0, comments: [], createdAt: new Date().toISOString() };
  store.posts.push(newPost);
  res.status(201).json(newPost);
};

const updatePost = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  const postIndex = store.posts.findIndex((p) => p.id === id);

  if (postIndex === -1) {
    const err = new Error('Post not found');
    err.statusCode = 404;
    return next(err);
  }

  const { title, content } = req.body;
  store.posts[postIndex] = {
    ...store.posts[postIndex],
    title: typeof title === 'string' && title.trim() ? title.trim() : store.posts[postIndex].title,
    content: typeof content === 'string' && content.trim() ? content.trim() : store.posts[postIndex].content,
    updatedAt: new Date().toISOString(),
  };

  res.json(store.posts[postIndex]);
};

const deletePost = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  const postIndex = store.posts.findIndex((p) => p.id === id);

  if (postIndex === -1) {
    const err = new Error('Post not found');
    err.statusCode = 404;
    return next(err);
  }

  store.posts.splice(postIndex, 1);
  res.status(204).send();
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
const updatePost = (req, res) => {
  const post = store.posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const { title, content, author, likes } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  if (author !== undefined) post.author = author;
  if (likes !== undefined) post.likes = likes;
  res.json(post);
};

const deletePost = (req, res) => {
  const idx = store.posts.findIndex(p => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Post not found' });
  const deleted = store.posts.splice(idx, 1)[0];
  res.json({ message: 'Post deleted', post: deleted });
};

const getComments = (req, res) => {
  const post = store.posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post.comments || []);
};

const addComment = (req, res) => {
  const post = store.posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const { author, text } = req.body;
  if (!author || !text) return res.status(400).json({ error: 'author and text are required' });
  const comment = { id: Date.now(), author, text, createdAt: new Date().toISOString() };
  post.comments = post.comments || [];
  post.comments.push(comment);
  res.status(201).json(comment);
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost, getComments, addComment };
