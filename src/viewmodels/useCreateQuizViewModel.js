// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export function useCreateQuizViewModel(onQuizCreate) {
//   const [quizTitle, setQuizTitle] = useState("");
//   const [questions, setQuestions] = useState([]);
//   const [questionCount, setQuestionCount] = useState(0);
//   const [optionCount, setOptionCount] = useState(0);

//   const navigate = useNavigate();

//   const generateQuestions = (totalQuestions, totalOptions) => {
//     setQuestions((previousQuestions) => {
//       const nextQuestions = [];
//       for (let questionIndex = 0; questionIndex < totalQuestions; questionIndex += 1) {
//         const previous = previousQuestions[questionIndex] || {
//           question: "",
//           options: [],
//           answer: null,
//         };

//         const nextOptions = [];
//         for (let optionIndex = 0; optionIndex < totalOptions; optionIndex += 1) {
//           nextOptions.push(previous.options[optionIndex] || "");
//         }

//         const nextAnswer =
//           previous.answer !== null && previous.answer < totalOptions
//             ? previous.answer
//             : null;

//         nextQuestions.push({
//           question: previous.question,
//           options: nextOptions,
//           answer: nextAnswer,
//         });
//       }

//       return nextQuestions;
//     });
//   };

//   const handleAddQuestion = () => {
//     if (!quizTitle.trim()) {
//       alert("Please enter a quiz title first!");
//       return;
//     }

//     if (optionCount < 2 || optionCount > 6) {
//       alert("Options should be between 2 and 6");
//       return;
//     }

//     generateQuestions(Number(questionCount), Number(optionCount));
//   };

//   const handleQuestionText = (questionIndex, value) => {
//     setQuestions((previous) => {
//       const updated = [...previous];
//       updated[questionIndex].question = value;
//       return updated;
//     });
//   };

//   const handleOptionChange = (questionIndex, optionIndex, value) => {
//     setQuestions((previous) => {
//       const updated = [...previous];
//       updated[questionIndex].options[optionIndex] = value;
//       return updated;
//     });
//   };

//   const handleAnswerChange = (questionIndex, optionIndex) => {
//     setQuestions((previous) => {
//       const updated = [...previous];
//       updated[questionIndex].answer = optionIndex;
//       return updated;
//     });
//   };

//   const handleSubmit = () => {
//     if (!quizTitle.trim()) {
//       alert("Enter Quiz Title first!");
//       return;
//     }

//     const hasIncomplete = questions.some(
//       (question) =>
//         question.question.trim() === "" ||
//         question.options.some((option) => option.trim() === "") ||
//         question.answer === null
//     );
//     if (hasIncomplete) {
//       const confirmSave = window.confirm(
//         "Some fields are blank. Do you want to continue filling them or save as it is?"
//       );
//       if (!confirmSave) {
//         return;
//       }
//     }

//     const finalQuestions = questions
//       .filter((q) => q.question.trim() !== "")
//       .map((q) => {
//         const finalOptions = q.options.filter((opt) => opt.trim() !== "");
//         return {
//           question: q.question,
//           options: finalOptions,
//           answer:
//             q.answer !== null && q.answer < finalOptions.length
//               ? q.answer
//               : null,
//         };
//       })
//       .filter((q) => q.options.length >= 2);

//     if (finalQuestions.length === 0) {
//       alert("No valid questions to save!");
//       return;
//     }

//     onQuizCreate({ title: quizTitle, questions: finalQuestions });

//     // Reset
//     setQuizTitle("");
//     setQuestions([]);
//     setQuestionCount(0);
//     setOptionCount(0);

//     navigate("/home/list");
//   };

//   return {
//     quizTitle, setQuizTitle,
//     questions, setQuestions,
//     questionCount, setQuestionCount,
//     optionCount, setOptionCount,
//     handleAddQuestion,
//     handleQuestionText,
//     handleOptionChange,
//     handleAnswerChange,
//     handleSubmit,
//   };
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { QuizSchema } from "../models/CreateQuizModel";

export function useCreateQuizViewModel(onQuizCreate) {
  const [quizTitle, setQuizTitle] = useState(QuizSchema.title);
  const [questions, setQuestions] = useState([]);
  const [questionCount, setQuestionCount] = useState(QuizSchema.questionCount);
  const [optionCount, setOptionCount] = useState(QuizSchema.optionCount);

  const navigate = useNavigate();

  const generateQuestions = (totalQuestions, totalOptions) => {
    setQuestions((previousQuestions) => {
      const nextQuestions = [];
      for (let questionIndex = 0; questionIndex < totalQuestions; questionIndex++) {
        const previous = previousQuestions[questionIndex] || {
          question: "",
          options: [],
          answer: null,
        };

        const nextOptions = [];
        for (let optionIndex = 0; optionIndex < totalOptions; optionIndex++) {
          nextOptions.push(previous.options[optionIndex] || "");
        }

        const nextAnswer =
          previous.answer !== null && previous.answer < totalOptions
            ? previous.answer
            : null;

        nextQuestions.push({
          question: previous.question,
          options: nextOptions,
          answer: nextAnswer,
        });
      }

      return nextQuestions;
    });
  };

  const handleAddQuestion = () => {
    if (!quizTitle.trim()) {
      alert("Please enter a quiz title first!");
      return;
    }

    if (optionCount < 2 || optionCount > 6) {
      alert("Options should be between 2 and 6");
      return;
    }

    generateQuestions(Number(questionCount), Number(optionCount));
  };

  const handleQuestionText = (questionIndex, value) => {
    setQuestions((previous) => {
      const updated = [...previous];
      updated[questionIndex].question = value;
      return updated;
    });
  };

  const handleOptionChange = (questionIndex, optionIndex, value) => {
    setQuestions((previous) => {
      const updated = [...previous];
      updated[questionIndex].options[optionIndex] = value;
      return updated;
    });
  };

  const handleAnswerChange = (questionIndex, optionIndex) => {
    setQuestions((previous) => {
      const updated = [...previous];
      updated[questionIndex].answer = optionIndex;
      return updated;
    });
  };

  const handleSubmit = () => {
    if (!quizTitle.trim()) {
      alert("Enter Quiz Title first!");
      return;
    }

    const hasIncomplete = questions.some(
      (question) =>
        question.question.trim() === "" ||
        question.options.some((option) => option.trim() === "") ||
        question.answer === null
    );

    if (hasIncomplete) {
      const confirmSave = window.confirm(
        "Some fields are blank. Do you want to continue filling them or save as it is?"
      );
      if (!confirmSave) {
        return;
      }
    }

    const finalQuestions = questions
      .filter((q) => q.question.trim() !== "")
      .map((q) => {
        const finalOptions = q.options.filter((opt) => opt.trim() !== "");
        return {
          question: q.question,
          options: finalOptions,
          answer:
            q.answer !== null && q.answer < finalOptions.length
              ? q.answer
              : null,
        };
      })
      .filter((q) => q.options.length >= 2);

    if (finalQuestions.length === 0) {
      alert("No valid questions to save!");
      return;
    }

    onQuizCreate({ title: quizTitle, questions: finalQuestions });

    // Reset state
    setQuizTitle("");
    setQuestions([]);
    setQuestionCount(0);
    setOptionCount(0);

    navigate("/home/list");
  };

  return {
    quizTitle, setQuizTitle,
    questions, setQuestions,
    questionCount, setQuestionCount,
    optionCount, setOptionCount,
    handleAddQuestion,
    handleQuestionText,
    handleOptionChange,
    handleAnswerChange,
    handleSubmit,
  };
}
