const { Schema, model } = require('mongoose');

const customerSchema = new Schema({
  name: { type: String, required: true },
  contact_info: { type: String, required: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

module.exports = model('Customer', customerSchema);