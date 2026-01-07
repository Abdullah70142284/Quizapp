import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { saveResult, getQuizById} from "../services/repo"

export function useQuizViewModel() {
  const navigate = useNavigate();
  const { id } = useParams();

  // state
  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  // fetch quiz from backend
  useEffect(() => {
    async function fetchQuiz() {
      try {
        const data = await getQuizById(id);
        setQuiz(data);
        setSelectedAnswers(Array(data.questions.length).fill(null));
      } catch (err) {
        console.error("Error loading quiz:", err);
      }
    }
    fetchQuiz();
  }, [id]);

  // handlers
  const handleSelect = (index) => {
    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[current] = index;
    setSelectedAnswers(updatedAnswers);
  };

  const nextQuestion = () => {
    if (selectedAnswers[current] === null) {
      alert("Please select an option");
      return;
    }
    setCurrent((prev) => prev + 1);
  };

  const prevQuestion = () => {
    if (current > 0) setCurrent((prev) => prev - 1);
  };

  const resetQuiz = () => {
    setCurrent(0);
    setSelectedAnswers(Array(quiz.questions.length).fill(null));
    setShowResult(false);
  };

  const handleBackToHome = () => {
    navigate("/home");
  };

  const showScore = () => {
    return quiz.questions.reduce((totalScore, q, index) => {
      return selectedAnswers[index] === q.answer ? totalScore + 1 : totalScore;
    }, 0);
  };

  const handleSubmit = async () => {
    const score = showScore();
    try {
      await saveResult({
        username: JSON.parse(localStorage.getItem("loggedIn"))?.username || "Guest",
        quizId: quiz.id,
        quizTitle: quiz.title,
        date: new Date().toLocaleString(),
        score,
        total: quiz.questions.length,
        answers: selectedAnswers,
      });
      setShowResult(true);
    } catch (err) {
      console.error("❌ Error saving result:", err);
    }
  };

  return {
    quiz,
    current,
    selectedAnswers,
    showResult,
    handleSelect,
    nextQuestion,
    prevQuestion,
    resetQuiz,
    handleBackToHome,
    showScore,
    handleSubmit,
  };
}
