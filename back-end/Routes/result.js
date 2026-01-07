const express = require("express");
const { readData, writeData } = require("../fileRepo");
const path =require("path")

const router = express.Router();
const FILE = path.join(__dirname, "../data/result.json");

router.get("/", (req, res) => { // fetch all results
  const results =readData(FILE);
  res.json(results);
});

router.post("/",(req, res)=>{
    const {username,quizId,quizTitle,date,score,total,answers} =req.body;

    if (!username || !quizId || !quizTitle || !date || score === undefined || !total) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const results = readData(FILE);
  const newResult = {
    username,
    quizId,
    quizTitle,
    date,
    score,
    total,
    answers,
  };

  results.push(newResult);
  writeData(FILE, results);

  res.json(newResult);
});

module.exports = router