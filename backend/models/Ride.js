const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema(
  {
    pickup: { type: String, required: true },
    destination: { type: String, required: true },
    rideType: { type: String, default: 'Executive Sedan' },
    price: { type: Number },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Ride', rideSchema);