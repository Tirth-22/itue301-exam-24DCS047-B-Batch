const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', async (details) => {
  const timestamp = () => new Date().toISOString();
  try {
    console.log(`[REMINDER] start ${timestamp()} ${details.appointmentNo}`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(`[REMINDER] done ${timestamp()} ${details.appointmentNo}`);
  } catch (error) {
    console.error(`[REMINDER] failed ${timestamp()}`, error.message);
  }
});
