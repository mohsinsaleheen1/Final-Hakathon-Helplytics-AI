const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['Response', 'Solved', 'Update', 'Admin'],
      default: 'Update',
    },
    message: { type: String, required: true, trim: true },
    request: { type: mongoose.Schema.Types.ObjectId, ref: 'Request' },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

notificationSchema.index({ user: 1, read: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
