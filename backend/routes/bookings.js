const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { protect } = require('../middleware/auth');
const sendEmail = require('../utils/sendEmail');

// @route  POST /api/bookings
// @desc   Client submits a booking
// @access Public
router.post('/', async (req, res) => {
  const { clientName, phone, email, city, serviceCategory, serviceId, eventDate, expectedGuests, budgetRange, additionalNotes } = req.body;
  try {
    if (!clientName || !phone || !email || !serviceCategory || !eventDate) {
      return res.status(400).json({ message: 'Name, phone, email, service category, and event date are required' });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    const booking = await Booking.create({
      clientName, phone, email, city,
      serviceCategory, serviceId,
      eventDate, expectedGuests, budgetRange, additionalNotes,
      isEmailVerified: false,
      otpCode,
      status: 'Pending'
    });

    const emailSent = await sendEmail({
      to: email,
      subject: 'Star Wings Events - Your Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <h2 style="color: #d4870a;">Booking Verification</h2>
          <p>Hi ${clientName},</p>
          <p>Thank you for choosing Star Wings Events! Please use the following code to verify your booking:</p>
          <div style="font-size: 24px; font-weight: bold; padding: 15px; background: #fbfbfb; display: inline-block; border-radius: 8px;">
            ${otpCode}
          </div>
          <p>If you did not request this booking, please ignore this email.</p>
        </div>
      `
    });

    res.status(201).json({ 
      message: 'Booking initialized. Please verify OTP.', 
      bookingId: booking._id,
      emailSent 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route  POST /api/bookings/verify-otp
// @desc   Verify Client OTP
// @access Public
router.post('/verify-otp', async (req, res) => {
  const { bookingId, otpCode } = req.body;
  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    if (booking.isEmailVerified) {
      return res.status(400).json({ message: 'Booking is already verified' });
    }

    if (booking.otpCode !== otpCode) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    booking.isEmailVerified = true;
    booking.otpCode = undefined; // Clear OTP after use
    await booking.save();

    res.json({ message: 'Booking verified successfully!', booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route  GET /api/bookings
// @desc   Admin gets all bookings
// @access Admin
router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const bookings = await Booking.find(filter)
      .populate('serviceId', 'title category')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Booking.countDocuments(filter);
    res.json({ bookings, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route  PUT /api/bookings/:id/status
// @desc   Admin updates booking status
// @access Admin
router.put('/:id/status', protect, async (req, res) => {
  const { status } = req.body;
  try {
    if (!['Pending', 'Confirmed', 'Completed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('serviceId', 'title category');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route  GET /api/bookings/analytics
// @desc   Admin gets analytics summary
// @access Admin
router.get('/analytics', protect, async (req, res) => {
  try {
    const total = await Booking.countDocuments();
    const pending = await Booking.countDocuments({ status: 'Pending' });
    const confirmed = await Booking.countDocuments({ status: 'Confirmed' });
    const completed = await Booking.countDocuments({ status: 'Completed' });

    // Most popular service categories
    const popularServices = await Booking.aggregate([
      { $group: { _id: '$serviceCategory', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json({ total, pending, confirmed, completed, popularServices });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
