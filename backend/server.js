const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("✅ MongoDB Connected"))
.catch(error => console.log("❌ MongoDB Error:", error));

// Alarm Schema
const alarmSchema = new mongoose.Schema({
    alarmTime: String,
    examName: String,
    examDate: String,
    studyGoal: String,
    sleepTime: String,
    task1: String,
    task2: String,
    task3: String,
    savedDate: String
});

// Profile Schema
const profileSchema = new mongoose.Schema({
    userName: String,
    userType: String,
    courseName: String,
    collegeName: String
});

const Alarm = mongoose.model("Alarm", alarmSchema);
const Profile = mongoose.model("Profile", profileSchema);

// Home API
app.get("/", (req, res) => {
    res.send("Smart Alarm Assistant MongoDB Backend Running");
});

// Save Alarm
app.post("/save-alarm", async (req, res) => {
    try {
        await Alarm.deleteMany({});
        const alarm = new Alarm(req.body);
        await alarm.save();

        console.log("Alarm Saved:", alarm);

        res.json({
            message: "Alarm saved successfully",
            data: alarm
        });
    } catch (error) {
        res.status(500).json({
            message: "Alarm save failed",
            error: error.message
        });
    }
});

// Get Alarm
app.get("/get-alarm", async (req, res) => {
    try {
        const alarm = await Alarm.findOne();
        res.json(alarm || {});
    } catch (error) {
        res.status(500).json({
            message: "Alarm fetch failed",
            error: error.message
        });
    }
});

// Save Profile
app.post("/save-profile", async (req, res) => {
    try {
        await Profile.deleteMany({});
        const profile = new Profile(req.body);
        await profile.save();

        console.log("Profile Saved:", profile);

        res.json({
            message: "Profile saved successfully",
            data: profile
        });
    } catch (error) {
        res.status(500).json({
            message: "Profile save failed",
            error: error.message
        });
    }
});

// Get Profile
app.get("/get-profile", async (req, res) => {
    try {
        const profile = await Profile.findOne();
        res.json(profile || {});
    } catch (error) {
        res.status(500).json({
            message: "Profile fetch failed",
            error: error.message
        });
    }
});

// Dashboard API
app.get("/dashboard", async (req, res) => {
    try {
        const alarm = await Alarm.findOne();
        const profile = await Profile.findOne();

        res.json({
            alarm: alarm || {},
            profile: profile || {}
        });
    } catch (error) {
        res.status(500).json({
            message: "Dashboard data fetch failed",
            error: error.message
        });
    }
});

// Server Start
app.listen(process.env.PORT, () => {
    console.log("🚀 Server running on port " + process.env.PORT);
});