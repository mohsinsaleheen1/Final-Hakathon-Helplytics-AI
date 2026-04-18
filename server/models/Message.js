const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    request: { type: mongoose.Schema.Types.ObjectId, ref: 'Request', required: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true, trim: true, minlength: 1 },
  },
  { timestamps: true }
);

messageSchema.index({ request: 1, sender: 1, receiver: 1 });

module.exports = mongoose.model('Message', messageSchema);
