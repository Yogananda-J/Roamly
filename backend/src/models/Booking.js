const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    routeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', required: true },
    date: { type: Date, required: true },
    seatsBooked: { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
    bookingReference: { type: String, unique: true },
    passengers: [{
      name: { type: String, required: true },
      age: { type: Number, required: true, min: 1, max: 120 },
      phone: { type: String, required: true },
      aadhar: { type: String, required: true }
    }]
  },
  { timestamps: true }
);

bookingSchema.index({ userId: 1, date: -1 });
bookingSchema.index({ bookingReference: 1 }, { unique: true });

// Generate booking reference before saving
bookingSchema.pre('save', function(next) {
  if (!this.bookingReference) {
    this.bookingReference = 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
