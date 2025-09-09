const Case = require('../models/Case');

exports.createCase = async (req, res) => {
  try {
    const caseItem = await Case.create(req.body);
    res.status(201).json(caseItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCases = async (req, res) => {
  try {
    const cases = await Case.find().populate('customer_id').populate('assigned_to');
    res.json(cases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};