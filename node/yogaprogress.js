const mongoose = require("mongoose");

const yogaprogressSchema = new mongoose.Schema(
  {
    selectedYogaDay: Number,
  },
  {
    collection: "YogaProgress",
  }
);

mongoose.model("YogaProgress", yogaprogressSchema);
