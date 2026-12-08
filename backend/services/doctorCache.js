const NodeCache = require('node-cache');

const doctorCache = new NodeCache({ stdTTL: 60, checkperiod: 10 });
const DOCTORS_CACHE_KEY = 'doctors:all';

module.exports = { DOCTORS_CACHE_KEY, doctorCache };
