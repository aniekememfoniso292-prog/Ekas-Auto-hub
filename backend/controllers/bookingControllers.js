const Booking = require('../models/Booking');
const { sendError } = require('../lib/helpers');


exports.createBooking = async (req, res) => {
  try {
    const { service, name, phone, car, date, time, notes } = req.body;
    const booking = await Booking.create({
      service,
      name,
      phone,
      car,
      date,
      time,
      notes,
      user: req.user?.id,
    });
    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    sendError(res, error);
  }
};


exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    sendError(res, error);
  }
};


exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    sendError(res, error);
  }
};


exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.status(200).json({ success: true, message: 'Booking deleted' });
  } catch (error) {
    sendError(res, error);
  }
};