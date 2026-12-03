<<<<<<< HEAD
require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const connectDB = require('./src/config/database');
=======
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Welcome to CommunityHub API");
});

app.get("/about", (req, res) => {
  res.send("CommunityHub - A community platform");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

// Keep the 404 handler after all routes.
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
require('dotenv').config();
>>>>>>> origin/main
const app = require('./src/app');
const PORT = process.env.PORT || 3000;

connectDB();
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
