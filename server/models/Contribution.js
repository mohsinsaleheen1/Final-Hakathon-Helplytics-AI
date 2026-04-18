const mongoose = require('mongoose');

const contributionSchema = new mongoose.Schema(
  {
    helper: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    request: { type: mongoose.Schema.Types.ObjectId, ref: 'Request', required: true },
    action: {
      type: String,
      enum: ['HelpOffer', 'RequestSolved', 'ContributionUpdate'],
      default: 'HelpOffer',
    },
  },
  { timestamps: true }
);

contributionSchema.index({ helper: 1, request: 1 });

module.exports = mongoose.model('Contribution', contributionSchema);
