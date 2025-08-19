const Joi = require('joi');

exports.taskSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),
  description: Joi.string().min(2).max(500).required(),
  deadline: Joi.date().required(),
  project: Joi.string().hex().length(24).required(),
  assignedMembers: Joi.array().items(Joi.string().hex().length(24)),
  status: Joi.string().valid('to-do', 'in-progress', 'done', 'cancelled').required()
});