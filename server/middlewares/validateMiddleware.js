const validate = (schema) => async (req, res, next) => {
  const validationTarget = ['GET', 'DELETE'].includes(req.method) ? req.query : req.body;
  const { error, value } = schema.validate(validationTarget, { abortEarly: false, allowUnknown: true });

  if (error) {
    const details = error.details.map((item) => item.message).join(', ');
    return res.status(400).json({ success: false, message: 'Validation failed', details });
  }

  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    req.body = value;
  } else {
    req.query = value;
  }

  next();
};

module.exports = { validate };
