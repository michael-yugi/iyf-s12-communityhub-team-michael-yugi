const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const addRequestTime = require('./middleware/addRequestTime');
const { errorHandler } = require('./middleware/errorHandler');
const postsRoutes = require('./routes/posts');

app.use(express.json());
app.use(logger);
app.use(addRequestTime);
app.use('/api/posts', postsRoutes);
app.get('/', (req, res) => res.json({ message: 'CommunityHub API', requestTime: req.requestTime }));
app.get('/about', (req, res) => res.json({ message: 'CommunityHub - a community platform for sharing posts', requestTime: req.requestTime }));
app.get('/api/time', (req, res) => res.json({ time: new Date().toISOString(), requestTime: req.requestTime }));
app.use(errorHandler);
module.exports = app;
