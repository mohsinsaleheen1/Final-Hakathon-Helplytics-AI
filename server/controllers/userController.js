const User = require('../models/User');

const getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json({ success: true, data: user });
};

const updateProfile = async (req, res) => {
  const updates = { ...req.body };

  if (updates.skills && !Array.isArray(updates.skills)) {
    updates.skills = [updates.skills];
  }
  if (updates.interests && !Array.isArray(updates.interests)) {
    updates.interests = [updates.interests];
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
    context: 'query',
  }).select('-password');

  res.json({ success: true, data: user });
};

module.exports = { getProfile, updateProfile };
