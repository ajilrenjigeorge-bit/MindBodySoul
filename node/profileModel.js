const mongoose = require('mongoose');

// Define the schema for the profile data
const profileSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  height: Number,
  weight: Number,
  bmi: Number,
  bmiStatus: String
});

// Create the "profileModel" model using the schema
const ProfileModel = mongoose.model('profileModel', profileSchema);

// Export the ProfileModel for use in other files
module.exports = mongoose.model('profileModel', profileSchema);
