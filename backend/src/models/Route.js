const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, text: true },
    type: { type: String, enum: ['flight', 'bus', 'train'], required: true, index: true },
    from: { type: String, required: true, text: true },
    to: { type: String, required: true, text: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    totalSeats: { type: Number, required: true },
    description: { type: String, required: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

routeSchema.index({ name: 'text', from: 'text', to: 'text' });
routeSchema.index({ from: 1, to: 1 });
routeSchema.index({ type: 1, from: 1, to: 1 });
routeSchema.index({ isActive: 1 });

module.exports = mongoose.model('Route', routeSchema);
