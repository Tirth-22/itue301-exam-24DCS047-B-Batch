const mongoose = require('mongoose');
const { TIME_SLOTS, VISIT_TYPES, normalizeAppointmentDate } = require('../utils/appointmentRules');

function validateAppointment(req, res, next) {
  const { doctorId, date, timeSlot, visitType = 'in-person' } = req.body || {};
  const normalizedDate = normalizeAppointmentDate(date);
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  if (!mongoose.isValidObjectId(doctorId)) {
    return res.status(400).json({ success: false, message: 'doctorId must be a valid MongoDB ObjectId' });
  }
  if (!normalizedDate || normalizedDate < today) {
    return res.status(400).json({ success: false, message: 'date must be a valid date that is not in the past' });
  }
  if (!TIME_SLOTS.includes(timeSlot)) {
    return res.status(400).json({ success: false, message: 'timeSlot is not available' });
  }
  if (!VISIT_TYPES.includes(visitType)) {
    return res.status(400).json({ success: false, message: 'visitType must be in-person or video' });
  }

  req.appointmentInput = { doctorId, date: normalizedDate, timeSlot, visitType };
  return next();
}

module.exports = validateAppointment;
