const mongoose = require('mongoose');
const { Schema } = mongoose;

const caseSchema = new Schema({
  customer: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  priority: { type: String, enum: ['low','medium','high'], default: 'low' },
  status: { type: String, enum: ['open','in_progress','resolved','closed'], default: 'open' }
}, { timestamps: true });

module.exports = mongoose.model('Case', caseSchema);
