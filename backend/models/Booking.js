const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    email: { type: String, trim: true, lowercase: true },
    city: { type: String, trim: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
    serviceCategory: {
      type: String,
      enum: ['Wedding Planning', 'Manpower', 'Catering', 'Decoration', 'Birthday', 'Corporate Events'],
      required: true,
    },
    eventDate: { type: Date, required: true },
    expectedGuests: { type: Number, default: 0 },
    budgetRange: { type: String },
    additionalNotes: { type: String },
    isEmailVerified: { type: Boolean, default: false },
    otpCode: { type: String },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', BookingSchema);
