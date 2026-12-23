let skills = [{ id: 1, profileId: 1, name: 'JavaScript', level: 'Intermediate' }];
let nextId = 2;

const getAll = () => skills;

const getById = (id) => skills.find((s) => s.id === id);

const create = (data) => {
  const skill = { id: nextId++, ...data };
  skills.push(skill);
  return skill;
};

const update = (id, data) => {
  const skill = getById(id);
  if (!skill) return null;
  Object.assign(skill, data);
  return skill;
};

const remove = (id) => {
  const index = skills.findIndex((s) => s.id === id);
  if (index === -1) return false;
  skills.splice(index, 1);
  return true;
};

const removeByProfileId = (profileId) => {
  skills = skills.filter((s) => s.profileId !== profileId);
};

module.exports = { getAll, getById, create, update, remove, removeByProfileId };
