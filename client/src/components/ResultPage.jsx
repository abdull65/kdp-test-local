import { useState } from "react";
import { ChevronDown } from 'lucide-react';

export default function ResultPage({ questions, userAnswers, retakeQuiz }) {
  const score = questions.reduce(
    (total, q, i) => total + (userAnswers[i] === q.answer ? 1 : 0),
    0
  );

  const [openIndexes, setOpenIndexes] = useState([]);

  const toggleCard = (index) => {
    setOpenIndexes(openIndexes.includes(index)
      ? openIndexes.filter((i) => i !== index)
      : [...openIndexes, index]);
  };

  const scoreColor =
    score / questions.length >= 0.8
      ? "text-green-600"
      : score / questions.length >= 0.5
      ? "text-orange-500"
      : "text-red-500";

  return (
    <div className="container">
      <div className="score-badge">
        <h1>Quiz Completed!</h1>
        <p className={scoreColor}>
          Your Score: {score} / {questions.length}
        </p>
      </div>

      <div className="review-section">
        {questions.map((q, i) => {
          const isOpen = openIndexes.includes(i);
          const isCorrect = userAnswers[i] === q.answer;

          return (
            <div key={i} className={`review-card ${isCorrect ? "correct" : "wrong"}`}>
              <div
                className="review-header"
                onClick={() => toggleCard(i)}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, cursor: "pointer" }}
              >
                <p style={{margin: "0", flex: 1}}>Q{i + 1}: {q.question}</p>
                <span style={{ display: "inline-block", transform: isOpen ? "rotate(-180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>
                    <ChevronDown />
                </span>
              </div>

              {isOpen && (
                <div className="review-body">
                  <p><strong>Correct Answer:</strong> {q.answer}. {q.options[q.answer]}</p>
                  <p><strong>Your Answer:</strong> {userAnswers[i] ? `${userAnswers[i]}. ${q.options[userAnswers[i]]}` : "Not Answered"}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button className="retake-button" onClick={retakeQuiz}>Retake Quiz</button>
    </div>
  );
}
