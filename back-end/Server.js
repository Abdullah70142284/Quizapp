const express = require('express');
const cors = require('cors');


const app = express();
const PORT = 5000;

app.use(cors());

app.use(express.json());


app.get('/', (req, res) => {
  res.send('Hello World!')
})

const quizzesRouter = require("./Routes/quizzes");
const resultRouter = require("./Routes/result");
const userRouter = require("./Routes/users");

app.use("/api/quizzes", quizzesRouter);
app.use("/api/result", resultRouter),
app.use("/api/users", userRouter);


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
