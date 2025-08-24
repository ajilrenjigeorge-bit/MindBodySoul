const mongoose = require("mongoose");

const legprogressSchema = new mongoose.Schema(
  {
    selectedLegDay: Number,
  },
  {
    collection: "LegProgress",
  }
);

mongoose.model("LegProgress", legprogressSchema);
