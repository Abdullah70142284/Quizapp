// import React from "react";
// import { useCreateQuizViewModel } from "../viewmodels/useCreateQuizViewModel";

// const CreateQuizForm = ({ onQuizCreate }) => {
//   const vm = useCreateQuizViewModel(onQuizCreate);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Create Your Quiz</h2>

//       <label style={{ display: "block", marginBottom: "10px" }}>Title:</label>
//       <input
//         type="text"
//         value={vm.quizTitle}
//         onChange={(e) => vm.setQuizTitle(e.target.value)}
//         placeholder="Enter quiz title"
//         style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
//       />

//       <label style={{ display: "block", marginBottom: "10px" }}>
//         Number of Questions:
//       </label>
//       <input
//         type="number"
//         value={vm.questionCount}
//         onChange={(e) => vm.setQuestionCount(Number(e.target.value))}
//         placeholder="Number of Questions"
//         style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
//       />

//       <label style={{ display: "block", marginBottom: "10px" }}>
//         Options per Question:
//       </label>
//       <input
//         type="number"
//         value={vm.optionCount}
//         onChange={(e) => vm.setOptionCount(Number(e.target.value))}
//         placeholder="Options per Question"
//         style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
//       />

//       <button onClick={vm.handleAddQuestion} style={{ marginBottom: "20px" }}>
//         Create Questions
//       </button>

//       {vm.questions.map((question, questionIndex) => (
//         <div key={questionIndex} style={{ marginBottom: "20px" }}>
//           <input
//             type="text"
//             placeholder={`Question ${questionIndex + 1}`}
//             value={question.question}
//             onChange={(e) =>
//               vm.handleQuestionText(questionIndex, e.target.value)
//             }
//             style={{ width: "60%", padding: "8px", marginBottom: "10px" }}
//           />

//           {question.options.map((option, optionIndex) => (
//             <div key={optionIndex}>
//               <input
//                 type="text"
//                 placeholder={`Option ${optionIndex + 1}`}
//                 value={option}
//                 onChange={(e) =>
//                   vm.handleOptionChange(questionIndex, optionIndex, e.target.value)
//                 }
//                 style={{ padding: "6px", margin: "4px" }}
//               />
//               <input
//                 type="radio"
//                 name={`correct-${questionIndex}`}
//                 checked={question.answer === optionIndex}
//                 onChange={() =>
//                   vm.handleAnswerChange(questionIndex, optionIndex)
//                 }
//               />
//               Correct
//             </div>
//           ))}
//         </div>
//       ))}

//       <br />
//       <button onClick={vm.handleSubmit} disabled={vm.questions.length === 0}>
//         Finish and Create Quiz
//       </button>
//     </div>
//   );
// };

// export default CreateQuizForm;


import React from "react";
import { useCreateQuizViewModel } from "../viewmodels/useCreateQuizViewModel";

const CreateQuizForm = ({ onQuizCreate }) => {
  const vm = useCreateQuizViewModel(onQuizCreate);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Your Quiz</h2>

      <label style={{ display: "block", marginBottom: "10px" }}>Title:</label>
      <input
        type="text"
        value={vm.quizTitle}
        onChange={(e) => vm.setQuizTitle(e.target.value)}
        placeholder="Enter quiz title"
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />

      <label style={{ display: "block", marginBottom: "10px" }}>
        Number of Questions:
      </label>
      <input
        type="number"
        value={vm.questionCount}
        onChange={(e) => vm.setQuestionCount(Number(e.target.value))}
        placeholder="Number of Questions"
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />

      <label style={{ display: "block", marginBottom: "10px" }}>
        Options per Question:
      </label>
      <input
        type="number"
        value={vm.optionCount}
        onChange={(e) => vm.setOptionCount(Number(e.target.value))}
        placeholder="Options per Question"
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />

      <button onClick={vm.handleAddQuestion} style={{ marginBottom: "20px" }}>
        Create Questions
      </button>

      {vm.questions.map((question, questionIndex) => (
        <div key={questionIndex} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder={`Question ${questionIndex + 1}`}
            value={question.question}
            onChange={(e) =>
              vm.handleQuestionText(questionIndex, e.target.value)
            }
            style={{ width: "60%", padding: "8px", marginBottom: "10px" }}
          />

          {question.options.map((option, optionIndex) => (
            <div key={optionIndex}>
              <input
                type="text"
                placeholder={`Option ${optionIndex + 1}`}
                value={option}
                onChange={(e) =>
                  vm.handleOptionChange(questionIndex, optionIndex, e.target.value)
                }
                style={{ padding: "6px", margin: "4px" }}
              />
              <input
                type="radio"
                name={`correct-${questionIndex}`}
                checked={question.answer === optionIndex}
                onChange={() =>
                  vm.handleAnswerChange(questionIndex, optionIndex)
                }
              />
              Correct
            </div>
          ))}
        </div>
      ))}

      <br />
      <button onClick={vm.handleSubmit} disabled={vm.questions.length === 0}>
        Finish and Create Quiz
      </button>
    </div>
  );
};

export default CreateQuizForm;
