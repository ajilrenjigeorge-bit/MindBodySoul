const mongoose = require('mongoose');

const exerciseTimeSchema = new mongoose.Schema({
  time: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const ExerciseTime = mongoose.model('ExerciseTime', exerciseTimeSchema);

module.exports = ExerciseTime;