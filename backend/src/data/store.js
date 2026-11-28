const store = {
  posts: [
    { id: 1, title: 'Learn Node.js', content: 'Node is awesome for backend', author: 'Jane', likes: 10, comments: [{ id: 101, author: 'John', text: 'Great intro!', createdAt: '2026-11-20T11:00:00Z' }], createdAt: '2026-11-20T10:00:00Z' },
    { id: 2, title: 'Express Middleware', content: 'Middleware runs between request and response', author: 'John', likes: 25, comments: [], createdAt: '2026-11-25T10:00:00Z' },
    { id: 3, title: 'Node vs Python', content: 'Comparison of backend languages', author: 'Jane', likes: 5, comments: [], createdAt: '2026-11-27T10:00:00Z' }
  ],
  users: []
};
module.exports = store;
