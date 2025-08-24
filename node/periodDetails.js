// periodDetails.js

const mongoose = require('mongoose');

const periodDetailsSchema = new mongoose.Schema({
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  }
},
{
    collection: "PeriodDetails",
  });

const PeriodDetails = mongoose.model('PeriodDetails', periodDetailsSchema);

module.exports = PeriodDetails;
