const express = require('express');
const Project = require('../models/Project');
const { projectSchema } = require('../validation/project');
const Team = require('../models/Team');
const router = express.Router();

// GET with pagination
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;
  const total = await Project.countDocuments({ isDeleted: false });
  const projects = await Project.find({ isDeleted: false })
    .populate({
      path: 'teamMembers',
      match: { isDeleted: false }
    })
    .skip(skip)
    .limit(limit);
  res.json({ projects, total, page, limit });
});

// POST create
router.post('/', async (req, res) => {
  const { error } = projectSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// PUT update
router.put('/:id', async (req, res) => {
  const { error } = projectSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const updated = await Project.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Project.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted (soft)' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;