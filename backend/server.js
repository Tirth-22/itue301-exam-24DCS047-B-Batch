require('dotenv').config();
const connectToDatabase = require('./config/db');
const app = require('./app');
require('./listeners/reminderListener');

const port = Number(process.env.PORT) || 5000;

async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required');
  }
  await connectToDatabase();
  app.listen(port, () => {
    console.log(`[SERVER] MediSlot API listening on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error('[SERVER] Startup failed:', error.message);
  process.exitCode = 1;
});
