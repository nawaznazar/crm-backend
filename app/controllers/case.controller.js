const Case = require('../models/case.model');

exports.list = async (req, res, next) => {
  try {
    const cases = await Case.find()
      .populate('customer','name status')
      .populate('assignedTo','username role')
      .sort({ createdAt: -1 });
    res.json(cases);
  } catch (e) { next(e); }
};

exports.getOne = async (req, res, next) => {
  try {
    const doc = await Case.findById(req.params.id)
      .populate('customer','name status')
      .populate('assignedTo','username role');
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const created = await Case.create(req.body);
    res.status(201).json(created);
  } catch (e) { next(e); }
};

exports.replace = async (req, res, next) => { // PUT
  try {
    const updated = await Case.findByIdAndUpdate(
      req.params.id, req.body, { new: true, overwrite: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) { next(e); }
};

exports.patch = async (req, res, next) => { // PATCH
  try {
    const updated = await Case.findByIdAndUpdate(
      req.params.id, { $set: req.body }, { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Case.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
