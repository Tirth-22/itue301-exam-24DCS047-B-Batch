const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const appointmentEvents = require('../events/appointmentEvents');
const {
  calculateFee,
  getNextAppointmentStatus
} = require('../utils/appointmentRules');

function createAppointmentNumber() {
  return `MS${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;
}

async function createAppointment(req, res) {
  const { doctorId, date, timeSlot, visitType } = req.appointmentInput;
  const doctor = await Doctor.findById(doctorId);
  if (!doctor || !doctor.isAvailable) {
    return res.status(400).json({ success: false, message: 'Doctor does not exist or is not available' });
  }

  const existing = await Appointment.findOne({
    doctorId,
    date,
    timeSlot,
    status: { $ne: 'cancelled' }
  }).select('_id');
  if (existing) {
    return res.status(409).json({ success: false, message: 'This doctor and time slot are already booked' });
  }

  const appointment = await Appointment.create({
    appointmentNo: createAppointmentNumber(),
    patientId: req.user.id,
    doctorId,
    date,
    timeSlot,
    visitType,
    fee: calculateFee(doctor.consultationFee, visitType)
  });
  const populatedAppointment = await appointment.populate('doctorId', 'name specialization');

  const details = {
    appointmentNo: appointment.appointmentNo,
    doctorName: doctor.name,
    date: appointment.date,
    timeSlot: appointment.timeSlot
  };
  appointmentEvents.emit('appointment-booked', details);

  return res.status(201).json({ success: true, data: populatedAppointment });
}

async function getMyAppointments(req, res) {
  const appointments = await Appointment.find({ patientId: req.user.id })
    .sort({ date: -1 })
    .populate('doctorId', 'name specialization');
  return res.json({ success: true, data: appointments });
}

async function cancelAppointment(req, res) {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) {
    return res.status(404).json({ success: false, message: 'Appointment not found' });
  }
  if (appointment.patientId.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: 'You can only cancel your own appointments' });
  }
  if (appointment.status !== 'booked') {
    return res.status(400).json({ success: false, message: 'Only booked appointments can be cancelled' });
  }

  appointment.status = 'cancelled';
  await appointment.save();
  await appointment.populate('doctorId', 'name specialization');
  return res.json({ success: true, data: appointment });
}

async function updateAppointmentStatus(req, res) {
  const { status } = req.body || {};
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) {
    return res.status(404).json({ success: false, message: 'Appointment not found' });
  }
  const expectedStatus = getNextAppointmentStatus(appointment.status);
  if (!expectedStatus || status !== expectedStatus) {
    return res.status(400).json({
      success: false,
      message: `Appointment must move to ${expectedStatus || 'no further status'}`
    });
  }

  appointment.status = status;
  await appointment.save();
  await appointment.populate('doctorId', 'name specialization');
  return res.json({ success: true, data: appointment });
}

module.exports = {
  cancelAppointment,
  createAppointment,
  getMyAppointments,
  updateAppointmentStatus
};
