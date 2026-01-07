// Base schema for Option
export const OptionSchema = "";

// Base schema for Question
export const QuestionSchema = {
  question: "",
  options: [OptionSchema],
  answer: null,
};

// Base schema for Quiz
export const QuizSchema = {
  title: "",
  questions: [QuestionSchema],
  questionCount: 0,
  optionCount: 0,
};
