const Message = require('../models/Message');
const Request = require('../models/Request');

const sendMessage = async (req, res) => {
  const { requestId, receiverId, content } = req.body;
  const senderId = req.user._id;

  const request = await Request.findById(requestId);
  if (!request) {
    return res.status(404).json({ success: false, message: 'Help request not found' });
  }

  if (!request.requester.equals(senderId) && !request.helpers.includes(senderId)) {
    return res.status(403).json({ success: false, message: 'You are not part of this request conversation' });
  }

  const message = await Message.create({
    request: requestId,
    sender: senderId,
    receiver: receiverId,
    content,
  });

  res.status(201).json({ success: true, data: message });
};

const fetchMessagesByRequest = async (req, res) => {
  const request = await Request.findById(req.params.requestId);
  if (!request) {
    return res.status(404).json({ success: false, message: 'Request not found' });
  }

  const userId = req.user._id;
  if (!request.requester.equals(userId) && !request.helpers.includes(userId)) {
    return res.status(403).json({ success: false, message: 'Not authorized to view these messages' });
  }

  const messages = await Message.find({ request: req.params.requestId })
    .sort({ createdAt: 1 })
    .populate('sender', 'name email')
    .populate('receiver', 'name email');

  res.json({ success: true, data: messages });
};

module.exports = { sendMessage, fetchMessagesByRequest };
