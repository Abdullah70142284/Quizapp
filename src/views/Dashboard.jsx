import React from "react";
import { useDashboardViewModel } from "../viewmodels/useDashboardViewModel";
import "./Dashboard.css"

function QuizDashboard() {
  const { attempts, filtered, filters, handleFilterChange } =
    useDashboardViewModel();

  return (
    <div className="dashboard">
      <h2 className="title">Results Dashboard</h2>

      <div className="filters">
        <select
          value={filters.username}
          onChange={(e) => handleFilterChange("username", e.target.value)}
        >
          <option value="">All Users</option>
          {attempts.map((a, i) => (
            <option key={i} value={a.username}>
              {a.username}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Filter by Quiz"
          value={filters.quiz}
          onChange={(e) => handleFilterChange("quiz", e.target.value)}
        />
        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => handleFilterChange("startDate", e.target.value)}
        />
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => handleFilterChange("endDate", e.target.value)}
        />
        <input
          type="number"
          placeholder="Min % Score"
          value={filters.minScore}
          onChange={(e) => handleFilterChange("minScore", e.target.value)}
        />
      </div>

      <table className="results-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Quiz</th>
            <th>Score</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((a, i) => (
            <tr key={i}>
              <td>{a.username}</td>
              <td>{a.quizTitle}</td>
              <td>
                {a.score}/{a.total} ({Math.round((a.score / a.total) * 100)}%)
              </td>
              <td>{a.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default QuizDashboard;
