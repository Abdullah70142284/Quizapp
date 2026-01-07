import React from "react";
import { useResultViewModel } from "../viewmodels/useResultViewModel";

const Result = ({ score, questions, selectedAnswers }) => {
  const { total, details } = useResultViewModel(score, questions, selectedAnswers);

  return (
    <div>
      <h2>Quiz Result</h2>
      <p>
        You scored {score} out of {total}
      </p>
      {details.map((item) => (
        <p key={item.index}>
          Q{item.index + 1}: Your Answer = {item.userAnswer} | Correct Answer ={" "}
          {item.correctAnswer}{" "}
          <strong>{item.isCorrect ? "✅" : "❌"}</strong>
        </p>
      ))}
    </div>
  );
};

export default Result;
