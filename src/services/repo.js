import axios from "axios";

const API_quizzes ="http://localhost:5000/api/quizzes";
const API_users ="http://localhost:5000/api/users";
const API_result ="http://localhost:5000/api/result";

// export function setItemInDb(quizId, quizTitle,score,questions,selectedAnswers){   OLD way
// const loggedInUser = JSON.parse(localStorage.getItem("loggedIn"));
// const resultData = {
//         username: loggedInUser ? loggedInUser.username : "Guest",
//         quizId: quizId,
//         quizTitle: quizTitle, 
//         date: new Date().toLocaleString(),
//         score: score,
//         total: questions.length,
//         answers: selectedAnswers
//       };
//       const existingAttempts = JSON.parse(localStorage.getItem('attempts')) || [];
//       existingAttempts.push(resultData);
//       localStorage.setItem("attempts", JSON.stringify(existingAttempts));
//       // localStorage.setItem(`attempts_${quizId}`, JSON.stringify(existingAttempts));

// }

// Save result
export async function saveResult(resultData) {
  const res = await axios.post(API_result, resultData);
  return res.data;
}

// Get all results 
export async function getResults() {
  const res = await axios.get(API_result);
  return res.data;
}

// Get all quizzes
export async function getQuizzes() {
  const res = await axios.get(API_quizzes);
  return res.data;
}

// Add new quiz
export async function addQuiz(newQuiz) {
  const res = await axios.post(API_quizzes, newQuiz);
  return res.data; // backend adds id
}

// Get quiz by ID
export async function getQuizById(id) {
  const res = await axios.get(`${API_quizzes}/${id}`);
  return res.data;
}

// signUp
export async function registerUser(newUser) {
  const res = await axios.post(API_users, newUser);
  return res.data;
}

// login
export async function loginUser(identifier, password) {
  const res = await axios.post(`${API_users}/login`, { identifier, password });
  return res.data;
}