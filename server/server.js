const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Weather = require("./models/Weather");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// POST → Receive data from simulator
app.post("/api/weather", async (req, res) => {
  try {
    const weather = new Weather({
      temperature: req.body.temperature,
      humidity: req.body.humidity,
    });

    await weather.save();

    res.status(201).json({ message: "Weather Data Saved" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET → Send latest data to frontend
app.get("/api/weather", async (req, res) => {
  const data = await Weather.findOne().sort({ createdAt: -1 });
  res.json(data);
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server Running on Port ${process.env.PORT}`);
});