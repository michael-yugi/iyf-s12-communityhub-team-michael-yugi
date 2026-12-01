const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true }],
    likes: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

postSchema.index({ title: 'text', content: 'text' });
postSchema.virtual('commentList', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'post',
});

postSchema.methods.like = function like() {
  this.likes += 1;
  return this.save();
};

module.exports = mongoose.model('Post', postSchema);
