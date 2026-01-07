const express = require("express");
const { readData, writeData } = require("../fileRepo");
const path =require("path")


const router = express.Router();
const FILE = path.join(__dirname, "../data/users.json");

// Register new user
router.post("/", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "All fields required" });
  }

  const users = readData(FILE);
  const exists = users.find(
    (u) => u.username === username || u.email === email
  );
  if (exists) {
    return res.status(400).json({ error: "User already exists" });
  }
  const newUser = { username, email, password};
  users.push(newUser);
  writeData(FILE, users);

  res.json(newUser);
});

// Login
router.post("/login",async (req, res) => {
  const { identifier, password } = req.body; // identifier = username OR email
  const users = readData(FILE);

  const user = users.find(
    (u) =>
      (u.username === identifier || u.email === identifier) &&
      u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
 res.json(user);
});


module.exports = router;
