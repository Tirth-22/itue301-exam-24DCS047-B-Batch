const mongoose = require('mongoose');

async function connectToDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is required');
  }

  await mongoose.connect(uri);
  console.log('[DATABASE] MongoDB connected');
}

module.exports = connectToDatabase;
