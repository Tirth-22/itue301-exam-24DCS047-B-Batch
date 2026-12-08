const Doctor = require('../models/Doctor');
const { DOCTORS_CACHE_KEY, doctorCache } = require('../services/doctorCache');

async function listDoctors(req, res) {
  const cachedDoctors = doctorCache.get(DOCTORS_CACHE_KEY);
  if (cachedDoctors) {
    res.set('X-Cache', 'HIT');
    return res.json({ success: true, data: cachedDoctors });
  }

  const doctors = await Doctor.find().sort({ name: 1 }).lean();
  doctorCache.set(DOCTORS_CACHE_KEY, doctors);
  res.set('X-Cache', 'MISS');
  return res.json({ success: true, data: doctors });
}

async function updateDoctorAvailability(req, res) {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) {
    return res.status(404).json({ success: false, message: 'Doctor not found' });
  }

  doctor.isAvailable = !doctor.isAvailable;
  await doctor.save();
  doctorCache.del(DOCTORS_CACHE_KEY);
  return res.json({ success: true, data: doctor });
}

module.exports = { listDoctors, updateDoctorAvailability };
