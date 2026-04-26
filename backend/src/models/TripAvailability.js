const mongoose = require('mongoose');

const tripAvailabilitySchema = new mongoose.Schema(
  {
    routeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', required: true, index: true },
    date: { type: Date, required: true, index: true },
    availableSeats: { type: Number, required: true },
    totalSeats: { type: Number, required: true }
  },
  { timestamps: true }
);

// Compound index for efficient queries
tripAvailabilitySchema.index({ routeId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('TripAvailability', tripAvailabilitySchema);
