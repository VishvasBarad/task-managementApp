const Joi = require('joi');

exports.teamSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  designation: Joi.string().min(2).max(50).required()
});