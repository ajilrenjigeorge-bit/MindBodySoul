const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
{
  date: Date,
  note: String
}, 
{ 
    collection: "Notes"
}); 

mongoose.model("Notes", noteSchema);