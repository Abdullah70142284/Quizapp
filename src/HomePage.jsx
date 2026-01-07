import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Quiz from "./views/Quiz";
import CreateQuizForm from "./views/CreateQuizForm";
import ListQuizzes from "./views/ListQuizzes";
import { useState, useEffect } from "react";
import { getQuizzes, addQuiz } from "./services/repo";
import QuizDashboard from "./views/Dashboard";

function Home() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

 
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedIn");
    if (!loggedInUser) {
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
  async function fetchQuizzes() {
    try {
      const data = await getQuizzes();
      setQuizzes(data); 
    } catch (err) {
      console.error("Error fetching quizzes:", err);
      setQuizzes([]); 
    }
  }
  fetchQuizzes();
}, []);


  // const handleQuizCreate = (newQuiz) => {
  //   const quizWithId = addQuiz(newQuiz);
  //   setQuizzes((prev) => [...prev, quizWithId]);
  // };

  const handleQuizCreate = async (newQuiz) => {
  try {
    const quizWithId = await addQuiz(newQuiz); // wait for backend response
    setQuizzes((prev) => [...prev, quizWithId]); // now safe
  } catch (error) {
    console.error("Error creating quiz:", error);
  }
};

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to logout?");
    if (confirmed) {
      localStorage.removeItem("loggedIn");
      navigate("/");
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button
        style={{ position: "absolute", top: "10px", left: "10px" }}
        onClick={handleBack}
      >
        Back
      </button>
      <button
        style={{ position: "absolute", top: "10px", right: "10px" }}
        onClick={handleLogout}
      >
        Logout
      </button>
      <Routes>
        
        {/* Home Page */}
        <Route
          path=""
          element={
            <div>
              <h1> Welcome to Quiz App</h1>

              <Link to="create">
                <button style={{ margin: "10px" }}> + Create Quiz</button>
              </Link>
              <Link to="list">
                <button style={{ margin: "10px" }}> Attempt Quiz</button>
              </Link>
              <Link to="results">
                <button style={{ margin: "10px" }}> Result</button>
              </Link>
            </div>
          }
        />

        {/* Create Quiz */}
        <Route
          path="create"
          element={<CreateQuizForm onQuizCreate={handleQuizCreate} />}
        />

        {/* List Quizzes */}
        <Route path="list" element={<ListQuizzes quizzes={quizzes} />} />

        {/* Attempt Quiz */}
        <Route path="quiz/:id" element={<Quiz />} />

        <Route path="results" element={<QuizDashboard />} />
      </Routes>
    </div>
  );
}

export default Home;
