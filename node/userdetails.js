
const mongoose=require("mongoose");

const userdetailsSchema = new mongoose.Schema(
    {
        fname: String,
        lname: String,
        email: { type:String,unique:true},
        password:String,
    },
    {
        collection:"UserInfo",
    }
);

mongoose.model("UserInfo",userdetailsSchema);
