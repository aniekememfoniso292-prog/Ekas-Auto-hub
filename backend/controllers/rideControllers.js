const Ride = require('../models/Ride');
const { sendError } = require('../lib/helpers');


const canAccess = (ride, user) =>
user.role === 'admin' || (ride.user && ride.user.toString() === user.id);


exports.getRides = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user.id };
    const rides = await Ride.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: rides.length, data: rides });
  } catch (error) {
    sendError(res, error);
  }
};

exports.getRideById = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    if (!canAccess(ride, req.user)) {
      return res.status(403).json({ success: false, message: 'You cannot view this ride' });
    }
    res.status(200).json({ success: true, data: ride });
  } catch (error) {
    sendError(res, error);
  }
};


exports.createRide = async (req, res) => {
  try {
    const { pickup, destination, rideType } = req.body;
    const ride = await Ride.create({
      pickup,
      destination,
      rideType,
      user: req.user.id,
    });
    res.status(201).json({ success: true, data: ride });
  } catch (error) {
    sendError(res, error);
  }
};


exports.updateRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    if (!canAccess(ride, req.user)) {
      return res.status(403).json({ success: false, message: 'You cannot change this ride' });
    }

    const isAdmin = req.user.role === 'admin';
    if (!isAdmin && ride.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Only pending rides can be changed' });
    }

    const allowed = isAdmin
      ? ['pickup', 'destination', 'rideType', 'price', 'status']
      : ['pickup', 'destination'];

    allowed.forEach((field) => {
      if (req.body[field] !== undefined) ride[field] = req.body[field];
    });

    await ride.save();
    res.status(200).json({ success: true, data: ride });
  } catch (error) {
    sendError(res, error);
  }
};


exports.setRideStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const ride = await Ride.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    res.status(200).json({ success: true, data: ride });
  } catch (error) {
    sendError(res, error);
  }
};

exports.deleteRide = async (req, res) => {
  try {
    const ride = await Ride.findByIdAndDelete(req.params.id);
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    res.status(200).json({ success: true, message: 'Ride deleted' });
  } catch (error) {
    sendError(res, error);
  }
};