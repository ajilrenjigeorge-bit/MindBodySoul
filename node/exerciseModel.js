const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  time: {
    type: Number,
    required: true
  }
});

const Exercise = mongoose.model('Exercise', exerciseSchema);

module.exports = mongoose.model('exerciseModel', exerciseSchema);