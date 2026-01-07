import { useState, useEffect } from "react";
import { getResults } from "../services/repo"

export function useDashboardViewModel() {
  const [attempts, setAttempts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({
    username: "",
    quiz: "",
    startDate: "",
    endDate: "",
    minScore: "",
  });

  // fetch results from backend
  useEffect(() => {
    async function fetchResults() {
      const data = await getResults();
      setAttempts(data);
      setFiltered(data);
    }
    fetchResults();
  }, []);

  // apply filters whenever they change
  useEffect(() => {
    let result = [...attempts];

    if (filters.username) {
      result = result.filter((a) => a.username === filters.username);
    }

    if (filters.quiz.trim()) {
      result = result.filter((a) =>
        a.quizTitle.toLowerCase().includes(filters.quiz.toLowerCase())
      );
    }

    if (filters.startDate) {
      result = result.filter(
        (a) => new Date(a.date) >= new Date(filters.startDate)
      );
    }

    if (filters.endDate) {
      result = result.filter(
        (a) => new Date(a.date) <= new Date(filters.endDate)
      );
    }

    if (filters.minScore) {
      result = result.filter(
        (a) => (a.score / a.total) * 100 >= Number(filters.minScore)
      );
    }

    setFiltered(result);
  }, [filters, attempts]);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  return { attempts, filtered, filters, handleFilterChange };
}
