const mongoose = require('mongoose');
const { TIME_SLOTS, VISIT_TYPES, APPOINTMENT_STATUSES } = require('../utils/appointmentRules');

const appointmentSchema = new mongoose.Schema(
  {
    appointmentNo: { type: String, required: true, unique: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    date: { type: Date, required: true },
    timeSlot: { type: String, required: true, enum: TIME_SLOTS },
    visitType: { type: String, required: true, enum: VISIT_TYPES, default: 'in-person' },
    fee: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      required: true,
      enum: APPOINTMENT_STATUSES,
      default: 'booked'
    }
  },
  { timestamps: true, collection: 'Appointment' }
);

appointmentSchema.index({ doctorId: 1, date: 1, timeSlot: 1 });
appointmentSchema.index({ patientId: 1, date: -1 });
appointmentSchema.index(
  { doctorId: 1, date: 1, timeSlot: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: ['booked', 'checked-in', 'in-consultation', 'completed'] }
    }
  }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
