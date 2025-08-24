const mongoose = require("mongoose");

const caloriesInfoSchema = new mongoose.Schema(
  {
    date: { type: Date, default: Date.now },
    totalBreakfastCalories: Number,
    totalLunchCalories: Number,
    totalSnacksCalories: Number,
    totalDinnerCalories: Number,
  },
  {
    collection: "CaloriesInfo",
  }
);

mongoose.model("CaloriesInfo", caloriesInfoSchema);
