const express = require("express");
const path = require("path");
const {readData,writeData} =require("../fileRepo")

const router = express.Router();
const filePath = path.join(__dirname, "../data/quizzes.json");


router.get("/", (req, res) => { // fetch all quizzes
  const quizzes =readData(filePath);
  res.json(quizzes);
});

router.get("/:id", (req, res) => {// fetch quiz by id
  const quizzes =readData(filePath);
  const quiz = quizzes.find((q) => q.id === req.params.id);
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  res.json(quiz);
});

router.post("/", (req, res) => {// set new quiz
  const quizzes =readData(filePath);
  const newQuiz = { id: Date.now().toString(), ...req.body };
  quizzes.push(newQuiz);
  writeData(filePath,quizzes);
  res.json(newQuiz);
});

module.exports = router;
