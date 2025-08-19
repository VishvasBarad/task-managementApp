const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  designation: { type: String, required: true },
  isDeleted: { type: Boolean, default: false }
});

module.exports = mongoose.model('Team', teamSchema);