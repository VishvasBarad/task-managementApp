const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  teamMembers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
  isDeleted: { type: Boolean, default: false }
});

module.exports = mongoose.model('Project', projectSchema);