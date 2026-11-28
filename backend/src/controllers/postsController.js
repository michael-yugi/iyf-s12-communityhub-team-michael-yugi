const store = require('../data/store');

const getAllPosts = (req, res) => {
  const { author, search, sort, page = 1, limit = 10 } = req.query;
  let result = [...store.posts];
  if (author) {
    result = result.filter(p => p.author.toLowerCase().includes(author.toLowerCase()));
  }
  if (search) {
    result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  }
  if (sort === 'newest') result.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (sort === 'popular') result.sort((a,b) => b.likes - a.likes);
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const start = (pageNum - 1) * limitNum;
  const paginated = result.slice(start, start + limitNum);
  res.json({ total: result.length, page: pageNum, limit: limitNum, posts: paginated });
};

const createPost = (req, res) => {
  const { title, content, author } = req.body;
  const newPost = { id: Date.now(), title, content, author, likes: 0, createdAt: new Date().toISOString() };
  store.posts.push(newPost);
  res.status(201).json(newPost);
};

module.exports = { getAllPosts, createPost };
