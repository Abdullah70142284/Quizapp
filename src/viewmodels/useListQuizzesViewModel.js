import { useState, useEffect } from "react";
import { getQuizzes } from "../services/repo"; // your existing service

export function useListQuizzesViewModel() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getQuizzes();
      setQuizzes(data || []);
    }
    fetchData();
  }, []);

  return { quizzes };
}
