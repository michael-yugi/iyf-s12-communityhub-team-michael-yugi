const express = require('express');
const mongoose = require('mongoose');
const logger = require('./middleware/logger');
const addRequestTime = require('./middleware/addRequestTime');
const { errorHandler } = require('./middleware/errorHandler');
const postsRoutes = require('./routes/posts');

const app = express();

app.use(express.json());
app.use(logger);
app.use(addRequestTime);
app.use('/api/posts', postsRoutes);
app.get('/', (req, res) => res.json({ message: 'CommunityHub API', requestTime: req.requestTime }));
app.get('/about', (req, res) => res.json({ message: 'CommunityHub - a community platform for sharing posts', requestTime: req.requestTime }));
app.get('/api/time', (req, res) => res.json({ time: new Date().toISOString(), requestTime: req.requestTime }));
app.get('/api/test-db', (req, res) => res.json({ status: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected', db: mongoose.connection.name, host: mongoose.connection.host }));
app.use(errorHandler);
module.exports = app;

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);