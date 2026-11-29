const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};

const fs = require('fs');
const path = require('path');

const logger = (req, res, next) => {
  const start = Date.now();
  const timestamp = new Date().toISOString();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logLine = `${timestamp} - ${req.method} ${req.url} - ${res.statusCode} - ${duration}ms\n`;
    console.log(logLine.trim());
    const logPath = path.join(__dirname, '../../logs.txt');
    fs.appendFileSync(logPath, logLine);
  });
  next();
};
module.exports = logger;
