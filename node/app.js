
  const e = require("express");
const express = require("express");
const app = express();
const mongoose = require("mongoose")
app.use(express.json());
const cors = require("cors");
app.use(cors());
const bcrypt = require("bcryptjs");
const jwt=require("jsonwebtoken");

const JWT_SECRET="hvdvay6ert71839289()aiyg8t87qt723932293883uhefiuh78ttq3ifi78272jbkj?[]]pou89ywe";

const mongoUrl = "mongodb+srv://ajilrenjigeorge:ajilrenji@cluster0.yd3cvcb.mongodb.net/?retryWrites=true&w=majority";

mongoose.connect(mongoUrl,{
    useNewUrlParser:true
}).then(()=>{console.log("Connected to database");
}).catch((e)=>console.log(e));

require("./userdetails");
require("./caloriesInfo");
require("./legprogress");
require("./periodDetails");
require("./yogaprogress");
require("./noteModel");
require("./profileModel");
require("./exerciseModel");
require("./sleepHoursmodel");
require("./waterIntakemodel");




const User=mongoose.model("UserInfo");
const CaloriesInfo = mongoose.model("CaloriesInfo");
const LegProgress=mongoose.model("LegProgress");
const PeriodDetails =mongoose.model("PeriodDetails");
const YogaProgress=mongoose.model("YogaProgress");
const Notes=mongoose.model("Notes");
const ProfileModel = require("./profileModel");
const ExerciseTime = require('./exerciseModel');
const SleepHours = require('./sleepHoursmodel');
const WaterIntake = require('./waterIntakemodel');


app.post("/register",async(req,res)=>{
    const { fname, lname, email, password } = req.body;
    const encryptedPassword=await bcrypt.hash(password, 10);
    try {
        const oldUser = await User.findOne({ email });

        if (oldUser) {
        return res.json({ error: "Üser Exists" });
        }
        await User.create({
            fname,
            lname,
            email,
            password: encryptedPassword ,
        });
        res.send({status:"ok"});
    } catch (error) {
        res.send({status:"error"});
    }
});

app.post("/login-user",async(req,res)=>{
    const{email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.json({error:"User Not Found"});   
    }
    if(await bcrypt.compare(password,user.password)){
        const token=jwt.sign({},JWT_SECRET);
        if(res.status(201)){
            return res.json({status:"ok",data:token});
        }else{
            return res.json({error:"error"});
        }
    }
    res.json({status:"error",error:"Invalid Password"});
});

app.post("/userData",async(req,res)=>{
    const{token}=req.body;
    try{
        const user=jwt.verify(token,JWT_SECRET);
        const useremail=user.email;
        User.findOne({email:useremail})
        .then((data)=>{
            res.send({status:"ok",data:data});
        })
        .catch((error)=>{
            res.send({status:"error",data:error});
        });
    }catch(error){}
});

  app.post("/save-calories", async (req, res) => {
    const { token,totalBreakfastCalories, totalLunchCalories, totalSnacksCalories, totalDinnerCalories } = req.body;

    const moment = require('moment');

    const formattedDate = moment().format('YYYY-MM-DD');

    try {
      await CaloriesInfo.create({
        date:formattedDate,
        totalBreakfastCalories,
        totalLunchCalories,
        totalSnacksCalories,
        totalDinnerCalories,
      });
  
      res.send({ status: "ok" });
    } catch (error) {
      console.error("Error saving to database:", error);
      res.status(500).json({ status: "error", error: "Internal Server Error" });
    }
  });


  app.get("/last-five-dates", async (req, res) => {
    try {
        const lastFiveDates = await CaloriesInfo.aggregate([
            {
                $group: {
                    _id: '$date',
                    breakfast: { $sum: '$totalBreakfastCalories' },
                    lunch: { $sum: '$totalLunchCalories' },
                    snacks: { $sum: '$totalSnacksCalories' },
                    dinner: { $sum: '$totalDinnerCalories' }
                }
            },
            { $sort: { _id: -1 } },
            { $limit: 5 }
        ]);

        res.json(lastFiveDates);
    } catch (error) {
        console.error('Error fetching last five dates:', error);
        res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});


  app.post("/save-leg-progress", async (req, res) => {
    const { selectedLegDay } = req.body;

    try {
        await LegProgress.create({ selectedLegDay });
        res.send({ status: "ok" });
    } catch (error) {
        console.error("Error saving leg progress:", error);
        res.status(500).json({ status: "error", error: "Internal Server Error" });
    }
});

app.get("/get-last-leg-day", async (req, res) => {
    try {
        const lastLegDay = await LegProgress.findOne().sort({ _id: -1 }).limit(1);
        if (lastLegDay) {
            res.json({ status: 'ok', lastDayCompleted: lastLegDay.selectedLegDay });
        } else {
            res.json({ status: 'error', error: 'No leg day completed yet' });
        }
    } catch (error) {
        console.error('Error fetching last leg day completed', error);
        res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});


app.post("/save-yoga-progress", async (req, res) => {
    const { selectedYogaDay } = req.body;

    try {
        await YogaProgress.create({ selectedYogaDay });
        res.send({ status: "ok" });
    } catch (error) {
        console.error("Error saving yoga progress:", error);
        res.status(500).json({ status: "error", error: "Internal Server Error" });
    }
});

app.get("/get-last-yoga-day", async (req, res) => {
    try {
        const lastYogaDay = await YogaProgress.findOne().sort({ _id: -1 }).limit(1);
        if (lastYogaDay) {
            res.json({ status: 'ok', lastDayCompleted: lastYogaDay.selectedYogaDay });
        } else {
            res.json({ status: 'error', error: 'No yoga day completed yet' });
        }
    } catch (error) {
        console.error('Error fetching last yoga day completed', error);
        res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});

app.post('/save-period-details', async (req, res) => {
    const { startDate, endDate } = req.body;
    try {
      const periodDetails = new PeriodDetails({
        startDate,
        endDate
      });
      await periodDetails.save();
      res.send({ status: 'ok' });
    } catch (error) {
      console.error('Error saving period details:', error);
      res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
  });

  app.get('/get-period-details', async (req, res) => {
    try {
        const periodDetails = await PeriodDetails.find().sort({ startDate: -1 }); // Fetching all period details sorted by creation date in descending order
        if (periodDetails.length > 0) {
            const periods = periodDetails.map(period => ({
                startDate: period.startDate,
                endDate: period.endDate
            }));
            res.send(periods);
        } else {
            res.status(404).json({ status: 'error', error: 'Period details not found' });
        }
    } catch (error) {
        console.error('Error fetching period details:', error);
        res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});

app.post("/save-note", async (req, res) => {
    const { date, note } = req.body;
    try {
      const newNote = new Notes({
        date: date,
        note: note 
      });
      await newNote.save();
      res.send({ status: 'ok' });
    } catch (error) {
      console.error('Error saving note:', error);
      res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
  });

  app.get("/get-notes", async (req, res) => {
    try {
      const notes = await Notes.find();
      res.json(notes);
    } catch (error) {
      console.error('Error fetching notes:', error);
      res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
  });

  app.post('/save-profile', async (req, res) => {
    const { name, age, gender, height, weight, bmi, bmiStatus } = req.body;

    try {
        const profile = new ProfileModel({
            name,
            age,
            gender,
            height,
            weight,
            bmi,
            bmiStatus
        });
        await profile.save();
        res.status(201).json({ status: 'ok', message: 'Profile saved successfully' });
    } catch (error) {
        console.error('Error saving profile:', error);
        res.status(500).json({ status: 'error', message: 'Internal Server Error' });
    }
});

app.post('/save-exercise-time', async (req, res) => {
    try {
        const { time } = req.body;

        // Create a new ExerciseTime document
        const exerciseTime = new ExerciseTime({ time });

        // Save the exercise time data to the database
        await exerciseTime.save();

        res.status(201).send({ message: 'Exercise time saved successfully' });
    } catch (error) {
        console.error('Error saving exercise time:', error);
        res.status(500).send({ error: 'Failed to save exercise time' });
    }
});

app.get("/exercise-time", async (req, res) => {
    try {
        const exerciseTimes = await ExerciseTime.find();
        res.json(exerciseTimes);
    } catch (error) {
        console.error("Error fetching exercise time data:", error);
        res.status(500).send("Internal Server Error");
    }
});

app.post("/save-water-intake", async (req, res) => {
    try {
      const { glasses } = req.body;
  
      const waterIntakeData = new WaterIntake({
        glasses,
      });
  
      await waterIntakeData.save();
      res.status(201).send({ message: 'Water intake saved successfully' });
    } catch (error) {
      console.error('Error saving water intake:', error);
      res.status(500).send({ error: 'Failed to save water intake' });
    }
  });
  
  app.post("/save-sleep-hours", async (req, res) => {
    try {
      const { hours } = req.body;
  
      const sleepHoursData = new SleepHours({
        hours,
      });
  
      await sleepHoursData.save();
      res.status(201).send({ message: 'Sleep hours saved successfully' });
    } catch (error) {
      console.error('Error saving sleep hours:', error);
      res.status(500).send({ error: 'Failed to save sleep hours' });
    }
  });
  
  app.get("/water-intake", async (req, res) => {
    try {
      const waterIntakeData = await WaterIntake.find();
      res.json(waterIntakeData);
    } catch (error) {
      console.error('Error fetching water intake data:', error);
      res.status(500).send('Internal Server Error');
    }
  });
  
  app.get("/sleep-hours", async (req, res) => {
    try {
      const sleepHoursData = await SleepHours.find();
      res.json(sleepHoursData);
    } catch (error) {
      console.error('Error fetching sleep hours data:', error);
      res.status(500).send('Internal Server Error');
    }
  });
  

app.listen(5000,()=>{
    console.log("Server Started");
});