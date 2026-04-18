const User = require('../models/User');

const getLeaderboard = async (req, res) => {
  const limit = Number(req.query.limit) || 10;

  const topHelpers = await User.find({ role: { $in: ['Can Help', 'Both'] } })
    .sort({ contributions: -1, trustScore: -1 })
    .limit(limit)
    .select('name email role contributions trustScore skills interests location');

  res.json({ success: true, data: topHelpers });
};

module.exports = { getLeaderboard };
