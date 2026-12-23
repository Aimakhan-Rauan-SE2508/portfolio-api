const Skill = require('../models/skillModel');
const Profile = require('../models/profileModel');

const pickFields = ({ profileId, name, level }) => ({
  profileId,
  name: name.trim(),
  level: level.trim()
});

const getSkills = (req, res) => {
  res.status(200).json(Skill.getAll());
};

const getSkill = (req, res) => {
  const skill = Skill.getById(Number(req.params.id));
  if (!skill) return res.status(404).json({ error: 'Skill not found' });
  res.status(200).json(skill);
};

const createSkill = (req, res) => {
  if (!Profile.getById(req.body.profileId)) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(201).json(Skill.create(pickFields(req.body)));
};

const updateSkill = (req, res) => {
  const id = Number(req.params.id);
  if (!Skill.getById(id)) return res.status(404).json({ error: 'Skill not found' });
  if (!Profile.getById(req.body.profileId)) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json(Skill.update(id, pickFields(req.body)));
};

const deleteSkill = (req, res) => {
  if (!Skill.remove(Number(req.params.id))) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.status(200).json({ message: 'Skill deleted' });
};

module.exports = { getSkills, getSkill, createSkill, updateSkill, deleteSkill };
