-- Standalone SQLite exercise: run with `sqlite3 communityhub.db < sql/task-21-5.sql`.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id       INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS posts (
  id        INTEGER PRIMARY KEY,
  author_id INTEGER NOT NULL REFERENCES users(id),
  title     TEXT NOT NULL,
  likes     INTEGER DEFAULT 0
);

INSERT OR IGNORE INTO users (id, username) VALUES
  (1, 'maisori'),
  (2, 'amina');

INSERT OR IGNORE INTO posts (id, author_id, title, likes) VALUES
  (1, 1, 'Hello SQL', 3),
  (2, 2, 'Joins are fun', 7),
  (3, 1, 'Second post', 1);

-- All posts, ordered from most to least liked.
SELECT posts.id, users.username AS author, posts.title, posts.likes
FROM posts
JOIN users ON users.id = posts.author_id
ORDER BY posts.likes DESC;

-- Posts by one author.
SELECT posts.id, users.username AS author, posts.title, posts.likes
FROM posts
JOIN users ON users.id = posts.author_id
WHERE users.username = 'maisori';

-- The join above links each post to the user who authored it.
