const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 10 },
    description: { type: String, required: true, trim: true, minlength: 20 },
    tags: [{ type: String, trim: true }],
    category: { type: String, required: true, trim: true },
    urgency: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Solved', 'Closed'],
      default: 'Open',
    },
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    helpers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    autoCategory: { type: String, trim: true },
    suggestedTags: [{ type: String, trim: true }],
    urgencyScore: { type: Number, min: 0, max: 100, default: 0 },
    summary: { type: String, trim: true },
    location: { type: String, trim: true },
  },
  { timestamps: true }
);

requestSchema.index({ category: 1 });
requestSchema.index({ urgency: 1 });
requestSchema.index({ tags: 1 });
requestSchema.index({ location: 1 });
requestSchema.index({ status: 1 });

module.exports = mongoose.model('Request', requestSchema);
