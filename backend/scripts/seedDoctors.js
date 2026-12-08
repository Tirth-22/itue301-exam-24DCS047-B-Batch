require('dotenv').config();
const mongoose = require('mongoose');
const connectToDatabase = require('../config/db');
const Doctor = require('../models/Doctor');

const doctors = [
  { name: 'Dr. Asha Mehta', specialization: 'Cardiology', consultationFee: 700, isAvailable: true },
  { name: 'Dr. Rohan Shah', specialization: 'Dermatology', consultationFee: 500, isAvailable: true },
  { name: 'Dr. Neha Patel', specialization: 'Pediatrics', consultationFee: 600, isAvailable: false }
];

async function seedDoctors() {
  await connectToDatabase();
  for (const doctor of doctors) {
    await Doctor.updateOne(
      { name: doctor.name },
      { $set: doctor },
      { upsert: true, runValidators: true }
    );
  }
  console.log('[SEED] Three doctors are ready');
  await mongoose.disconnect();
}

seedDoctors().catch(async (error) => {
  console.error('[SEED] Failed:', error.message);
  await mongoose.disconnect();
  process.exitCode = 1;
});
