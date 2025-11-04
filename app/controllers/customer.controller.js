const Customer = require('../models/customer.model');

exports.list = async (req, res, next) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (e) { next(e); }
};

exports.getOne = async (req, res, next) => {
  try {
    const doc = await Customer.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const created = await Customer.create(req.body);
    res.status(201).json(created);
  } catch (e) { next(e); }
};

exports.replace = async (req, res, next) => { // PUT
  try {
    const updated = await Customer.findByIdAndUpdate(
      req.params.id, req.body, { new: true, overwrite: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) { next(e); }
};

exports.patch = async (req, res, next) => { // PATCH
  try {
    const updated = await Customer.findByIdAndUpdate(
      req.params.id, { $set: req.body }, { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Customer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
