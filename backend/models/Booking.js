const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    service: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: Number, required: true },
    car: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    notes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },

    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);