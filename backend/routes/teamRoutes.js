const express = require('express');
const Team = require('../models/Team');
const { teamSchema } = require('../validation/team');
const router = express.Router();

// GET list with pagination
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;
  const total = await Team.countDocuments({ isDeleted: false });
  const teams = await Team.find({ isDeleted: false }).skip(skip).limit(limit);
  res.json({ teams, total, page, limit });
});

// POST create
router.post('/', async (req, res) => {
  const { error } = teamSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const team = new Team(req.body);
    await team.save();
    res.status(201).json(team);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// PUT update
router.put('/:id', async (req, res) => {
  const { error } = teamSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const updated = await Team.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Team.findOneAndUpdate(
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