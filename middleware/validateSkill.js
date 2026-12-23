const validateSkill = (req, res, next) => {
  const body = req.body || {};
  const missing = ['name', 'level'].filter(
    (field) => typeof body[field] !== 'string' || body[field].trim() === ''
  );
  if (!Number.isInteger(body.profileId)) missing.push('profileId');

  if (missing.length > 0) {
    return res.status(400).json({ error: 'Missing or invalid fields', fields: missing });
  }
  next();
};

module.exports = validateSkill;
