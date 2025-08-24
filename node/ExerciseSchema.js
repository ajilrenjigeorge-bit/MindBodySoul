const mongoose = require("mongoose");
var Schema = mongoose.Schema;
const { Schema } = mongoose;

const ExerciseSchema = new Schema(
  {
    timeSpent: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "UserInfo", // Reference to the UserInfo model
    },
  },
  {
    collection: "TimeSpentMeditation",
  }
);

mongoose.model("Exercise", ExerciseSchema);