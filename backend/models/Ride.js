const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
    pickup: {type: String, required: true},
    destination: String,
    price: Number,
    status:{type: String, default: 'Pending'},
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
},{timestamps: true});
module.exports = mongoose.model('Ride', rideSchema);