const validateProfile = (req, res, next) => {
  const body = req.body || {};
  const required = ['name', 'email', 'title', 'biography'];

  const missing = required.filter(
    (field) => typeof body[field] !== 'string' || body[field].trim() === ''
  );
  if (missing.length > 0) {
    return res.status(400).json({ error: 'Missing or invalid fields', fields: missing });
  }

  if (!/^\S+@\S+\.\S+$/.test(body.email.trim())) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  next();
};

module.exports = validateProfile;
