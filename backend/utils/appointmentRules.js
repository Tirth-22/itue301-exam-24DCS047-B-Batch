const TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30'
];
const VISIT_TYPES = ['in-person', 'video'];
const APPOINTMENT_STATUSES = [
  'booked',
  'checked-in',
  'in-consultation',
  'completed',
  'cancelled'
];
const FORWARD_STATUSES = ['booked', 'checked-in', 'in-consultation', 'completed'];

function calculateFee(consultationFee, visitType) {
  return visitType === 'video' ? Math.round(consultationFee * 0.8) : consultationFee;
}

function normalizeAppointmentDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return null;
  }
  return date;
}

function getNextAppointmentStatus(currentStatus) {
  const currentIndex = FORWARD_STATUSES.indexOf(currentStatus);
  if (currentIndex < 0) {
    return null;
  }
  return FORWARD_STATUSES[currentIndex + 1] || null;
}

module.exports = {
  APPOINTMENT_STATUSES,
  FORWARD_STATUSES,
  TIME_SLOTS,
  VISIT_TYPES,
  calculateFee,
  getNextAppointmentStatus,
  normalizeAppointmentDate
};
