const mongoose = require('mongoose');

const sleepHoursSchema = new mongoose.Schema({
  hours: {
    type: Number,
    required: true,
  },
});

const SleepHours = mongoose.model('SleepHours', sleepHoursSchema);

module.exports = mongoose.model('sleepHoursmodel', sleepHoursSchema);