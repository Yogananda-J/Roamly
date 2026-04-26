const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['flight', 'bus', 'train'], required: true, index: true },
    title: { type: String, required: true, text: true },
    from: { type: String, required: true, text: true },
    to: { type: String, required: true, text: true },
    departureDate: { type: Date, required: true, index: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    seats: { type: Number, required: true },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

tripSchema.index({ title: 'text', from: 'text', to: 'text' });

module.exports = mongoose.model('Trip', tripSchema);
