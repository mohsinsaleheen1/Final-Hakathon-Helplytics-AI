const Joi = require('joi');

const authRegisterSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('Need Help', 'Can Help', 'Both').required(),
});

const authLoginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateProfileSchema = Joi.object({
  name: Joi.string().min(2),
  skills: Joi.array().items(Joi.string().trim()).max(20),
  interests: Joi.array().items(Joi.string().trim()).max(20),
  location: Joi.object({
    city: Joi.string().trim().allow('', null),
    state: Joi.string().trim().allow('', null),
    country: Joi.string().trim().allow('', null),
  }),
});

const createRequestSchema = Joi.object({
  title: Joi.string().min(10).required(),
  description: Joi.string().min(20).required(),
  tags: Joi.array().items(Joi.string().trim()).max(15),
  category: Joi.string().trim().allow('', null),
  urgency: Joi.string().valid('Low', 'Medium', 'High', 'Critical').allow('', null),
  location: Joi.string().trim().allow('', null),
});

const updateRequestSchema = Joi.object({
  title: Joi.string().min(10),
  description: Joi.string().min(20),
  tags: Joi.array().items(Joi.string().trim()).max(15),
  category: Joi.string().trim(),
  urgency: Joi.string().valid('Low', 'Medium', 'High', 'Critical'),
  location: Joi.string().trim().allow('', null),
});

const createMessageSchema = Joi.object({
  requestId: Joi.string().required(),
  receiverId: Joi.string().required(),
  content: Joi.string().min(1).required(),
});

module.exports = {
  authRegisterSchema,
  authLoginSchema,
  updateProfileSchema,
  createRequestSchema,
  updateRequestSchema,
  createMessageSchema,
};
