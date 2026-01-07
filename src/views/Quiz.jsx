import React from "react";
import Question from "./Question"
import Result from "../views/Result"
import { useQuizViewModel } from "../viewmodels/useQuizViewModel";

function Quiz() {
  const {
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
  } = useQuizViewModel();

  if (!quiz) return <p>Quiz not found.</p>;

  const questions = quiz.questions;

  return (
    <div style={{ padding: "20px" }}>
      {!showResult ? (
        <>
          <h2>{quiz.title}</h2>
          <Question
            questionData={questions[current]}
            currentIndex={current}
            total={questions.length}
            selectedAnswer={selectedAnswers[current]}
            onSelect={handleSelect}
          />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button onClick={prevQuestion} disabled={current === 0}>
              Previous
            </button>
            <button
              onClick={
                current === questions.length - 1 ? handleSubmit : nextQuestion
              }
            >
              {current === questions.length - 1 ? "Submit" : "Next"}
            </button>
          </div>
        </>
      ) : (
        <>
          <Result
            score={showScore()}
            questions={questions}
            selectedAnswers={selectedAnswers}
          />
          <button onClick={resetQuiz}>Retry</button>
          <button onClick={handleBackToHome}>Home</button>
        </>
      )}
    </div>
  );
}

export default Quiz;
