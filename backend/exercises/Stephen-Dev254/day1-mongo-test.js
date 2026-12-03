// Day 1 - Connect to MongoDB - Stephen Muriu
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Post = require('../../src/models/Post');
async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
  const post = await Post.create({ title: 'Day 1 Test Post', content: 'Testing MongoDB Atlas connection with Mongoose', author: 'Steve' });
  console.log('Created:', post._id);
  const found = await Post.findById(post._id);
  console.log('Found:', found.title);
  await Post.findByIdAndDelete(post._id);
  console.log('Cleaned up test post');
  await mongoose.disconnect();
}
run();
