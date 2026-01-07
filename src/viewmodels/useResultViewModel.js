export function useResultViewModel(score, questions, selectedAnswers) {
  const details = questions.map((q, index) => {
    const userIndex = selectedAnswers[index];
    const userAnswer = userIndex !== null ? q.options[userIndex] : "No Answer";
    const correctAnswer = q.options[q.answer];
    const isCorrect = userIndex === q.answer;

    return {
      question: q,
      index,
      userAnswer,
      correctAnswer,
      isCorrect,
    };
  });

  return { score, total: questions.length, details };
}
