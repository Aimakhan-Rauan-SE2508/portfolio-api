const Profile = require('../models/profileModel');
const Skill = require('../models/skillModel');

const pickFields = ({ name, email, title, biography }) => ({
  name: name.trim(),
  email: email.trim(),
  title: title.trim(),
  biography: biography.trim()
});

const getProfiles = (req, res) => {
  res.status(200).json(Profile.getAll());
};

const getProfile = (req, res) => {
  const profile = Profile.getById(Number(req.params.id));
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.status(200).json(profile);
};

const createProfile = (req, res) => {
  const profile = Profile.create(pickFields(req.body));
  res.status(201).json(profile);
};

const updateProfile = (req, res) => {
  const profile = Profile.update(Number(req.params.id), pickFields(req.body));
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.status(200).json(profile);
};

const deleteProfile = (req, res) => {
  const id = Number(req.params.id);
  if (!Profile.remove(id)) return res.status(404).json({ error: 'Profile not found' });
  Skill.removeByProfileId(id);
  res.status(200).json({ message: 'Profile deleted' });
};

module.exports = { getProfiles, getProfile, createProfile, updateProfile, deleteProfile };
