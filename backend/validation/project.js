const Joi = require('joi');

exports.projectSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  description: Joi.string().min(2).max(200).required(),
  teamMembers: Joi.array().items(Joi.string().hex().length(24)).required()
});