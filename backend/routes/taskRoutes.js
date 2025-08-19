const express = require('express');
const Task = require('../models/Task');
const { taskSchema } = require('../validation/task');
const Project = require('../models/Project');
const Team = require('../models/Team');
const router = express.Router();

// GET with filters & pagination
router.get('/', async (req, res) => {
  const { project, member, status, search, startDate, endDate, page = 1, limit = 5 } = req.query;
  const filter = { isDeleted: false };
  if (project) filter.project = project;
  if (member) filter.assignedMembers = member;
  if (status) filter.status = status;
  if (search) filter.$or = [
    { title: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ];
  if (startDate || endDate) {
    filter.deadline = {};
    if (startDate) filter.deadline.$gte = new Date(startDate);
    if (endDate) filter.deadline.$lte = new Date(endDate);
  }
  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .populate({
      path: 'project',
      match: { isDeleted: false }
    })
    .populate({
      path: 'assignedMembers',
      match: { isDeleted: false }
    })
    .skip(skip)
    .limit(parseInt(limit));
  res.json({ tasks, total, page: parseInt(page), limit: parseInt(limit) });
});

// POST create
router.post('/', async (req, res) => {
  const { error } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// PUT update
router.put('/:id', async (req, res) => {
  const { error } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const updated = await Task.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Task.findOneAndUpdate(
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