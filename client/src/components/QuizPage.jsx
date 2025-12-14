import { useState } from "react";
import BackButton from "./BackButton";

export default function QuizPage({ questions, finishQuiz, goBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  // Guard: If no questions, show message
  if (!questions || !Array.isArray(questions) || questions.length === 0) {
    return (
      <div className="container">
        <p>No questions available for this test.</p>
        <button onClick={goBack} style={{ marginTop: "15px" }}>Back</button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  // Guard: if currentQuestion somehow undefined
  if (!currentQuestion) {
    return (
      <div className="container">
        <p>Question not found.</p>
        <button onClick={goBack} style={{ marginTop: "15px" }}>Back</button>
      </div>
    );
  }

  const handleOptionClick = (option) => {
    setAnswers({ ...answers, [currentIndex]: option });
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const prevQuestion = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const submitQuiz = () => {
    finishQuiz(answers);
  };

  return (
    <div className="container">
      <BackButton onClick={goBack} />
      {/* Progress Bar */}
      <div>
        <div style={{display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, width: "60px", padding: "10px", backgroundColor: "#f3f4f6", color: "#1e3a8a", fontWeight: 600, borderRadius: "20px", marginLeft: "auto", marginBottom: "10px"  }}>
            <span>{currentIndex + 1}</span>of<span>{questions.length}</span>
        </div>
      <div className="progress-bar">
        <div
          className="progress-bar-inner"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        ></div>
      </div>
        </div>

      {/* Question Card */}
      <div className="question-card">
        <h2>
          Question
        </h2>
        <p>{currentQuestion.question}</p>

        <div className="options">
          {currentQuestion.options && Object.entries(currentQuestion.options).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleOptionClick(key)}
              className={answers[currentIndex] === key ? "selected" : ""}
            >
              {key}. {value}
            </button>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button onClick={prevQuestion} disabled={currentIndex === 0}>
          Previous
        </button>

        {currentIndex < questions.length - 1 ? (
          <button onClick={nextQuestion}>Next</button>
        ) : (
          <button onClick={submitQuiz}>Submit Quiz</button>
        )}
      </div>
    </div>
  );
}
