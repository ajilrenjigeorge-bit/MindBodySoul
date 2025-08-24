const mongoose = require('mongoose');

const waterIntakeSchema = new mongoose.Schema({
  glasses: {
    type: Number,
    required: true,
  },
});

const WaterIntake = mongoose.model('WaterIntake', waterIntakeSchema);

module.exports = mongoose.model('waterIntakemodel', waterIntakeSchema);