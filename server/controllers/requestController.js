const Request = require('../models/Request');
const User = require('../models/User');
const Notification = require('../models/Notification');
const Contribution = require('../models/Contribution');
const { enhanceRequestAI } = require('../utils/aiUtils');
const { buildPagination } = require('../utils/pagination');

const createRequest = async (req, res) => {
  const { title, description, tags = [], category, urgency, location } = req.body;
  const user = req.user;

  const aiPayload = enhanceRequestAI({ title, description, category, urgency });
  const targetLocation = location || [user.location.city, user.location.state, user.location.country].filter(Boolean).join(', ');

  const request = await Request.create({
    title,
    description,
    tags: tags.length ? tags : aiPayload.suggestedTags,
    category: aiPayload.category,
    urgency: aiPayload.urgency,
    autoCategory: aiPayload.autoCategory,
    suggestedTags: aiPayload.suggestedTags,
    urgencyScore: aiPayload.urgencyScore,
    summary: aiPayload.summary,
    requester: user._id,
    location: targetLocation,
  });

  await Notification.create({
    user: user._id,
    type: 'Update',
    message: 'Your help request has been successfully created.',
    request: request._id,
  });

  res.status(201).json({ success: true, data: request });
};

const getRequests = async (req, res) => {
  const { category, urgency, skills, location, page = 1, limit = 10, status } = req.query;
  const filters = {};

  if (category) filters.category = category;
  if (urgency) filters.urgency = urgency;
  if (status) filters.status = status;
  if (skills) {
    const skillArray = skills.split(',').map((tag) => tag.trim()).filter(Boolean);
    filters.tags = { $in: skillArray };
  }
  if (location) {
    filters.location = { $regex: location, $options: 'i' };
  }

  const { currentPage, pageSize, skip } = buildPagination(page, limit);
  const total = await Request.countDocuments(filters);
  const requests = await Request.find(filters)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(pageSize)
    .populate('requester', 'name email role location trustScore contributions')
    .populate('helpers', 'name email role');

  res.json({
    success: true,
    meta: {
      total,
      currentPage,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
    data: requests,
  });
};

const getRequestById = async (req, res) => {
  const request = await Request.findById(req.params.id)
    .populate('requester', 'name email role location trustScore contributions')
    .populate('helpers', 'name email role');

  if (!request) {
    return res.status(404).json({ success: false, message: 'Request not found' });
  }

  res.json({ success: true, data: request });
};

const updateRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);
  if (!request) {
    return res.status(404).json({ success: false, message: 'Request not found' });
  }

  if (!request.requester.equals(req.user._id) && !req.user.isAdmin) {
    return res.status(403).json({ success: false, message: 'Not permitted to update this request' });
  }

  const updates = req.body;
  if (updates.title || updates.description || updates.category || updates.urgency) {
    const aiPayload = enhanceRequestAI({
      title: updates.title || request.title,
      description: updates.description || request.description,
      category: updates.category || request.category,
      urgency: updates.urgency || request.urgency,
    });
    updates.autoCategory = aiPayload.autoCategory;
    updates.suggestedTags = aiPayload.suggestedTags;
    updates.urgencyScore = aiPayload.urgencyScore;
    updates.summary = aiPayload.summary;
    updates.category = aiPayload.category;
    updates.urgency = aiPayload.urgency;
  }

  const updatedRequest = await Request.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
    context: 'query',
  });

  await Notification.create({
    user: request.requester,
    type: 'Update',
    message: 'Your request has been updated successfully.',
    request: request._id,
  });

  res.json({ success: true, data: updatedRequest });
};

const deleteRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);
  if (!request) {
    return res.status(404).json({ success: false, message: 'Request not found' });
  }

  if (!request.requester.equals(req.user._id) && !req.user.isAdmin) {
    return res.status(403).json({ success: false, message: 'Not permitted to delete this request' });
  }

  await request.remove();
  res.json({ success: true, message: 'Request deleted successfully' });
};

const solveRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);
  if (!request) {
    return res.status(404).json({ success: false, message: 'Request not found' });
  }

  if (!request.requester.equals(req.user._id) && !req.user.isAdmin) {
    return res.status(403).json({ success: false, message: 'Not permitted to solve this request' });
  }

  request.status = 'Solved';
  await request.save();

  await Notification.create({
    user: request.requester,
    type: 'Solved',
    message: 'Your help request has been marked as solved.',
    request: request._id,
  });

  await Promise.all(
    request.helpers.map((helperId) =>
      Notification.create({
        user: helperId,
        type: 'Solved',
        message: `Request '${request.title}' has been marked solved. Thank you for helping!`,
        request: request._id,
      })
    )
  );

  res.json({ success: true, data: request });
};

const helpRequest = async (req, res) => {
  const request = await Request.findById(req.params.id).populate('requester');
  if (!request) {
    return res.status(404).json({ success: false, message: 'Request not found' });
  }

  if (request.requester._id.equals(req.user._id)) {
    return res.status(400).json({ success: false, message: 'Cannot offer help on your own request' });
  }

  if (request.helpers.includes(req.user._id)) {
    return res.status(400).json({ success: false, message: 'You already offered help for this request' });
  }

  request.helpers.push(req.user._id);
  await request.save();

  const contribution = await Contribution.create({
    helper: req.user._id,
    request: request._id,
    action: 'HelpOffer',
  });

  await User.findByIdAndUpdate(req.user._id, {
    $inc: { contributions: 1, trustScore: 1 },
  });

  await Notification.create({
    user: request.requester._id,
    type: 'Response',
    message: `${req.user.name} is ready to help on your request '${request.title}'.`,
    request: request._id,
  });

  res.status(200).json({ success: true, data: { request, contribution } });
};

module.exports = {
  createRequest,
  getRequests,
  getRequestById,
  updateRequest,
  deleteRequest,
  solveRequest,
  helpRequest,
};
