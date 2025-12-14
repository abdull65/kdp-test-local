import { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import TestSelectionPage from "./components/TestSelectionPage";
import QuizPage from "./components/QuizPage";
import ResultPage from "./components/ResultPage";
import questionsData from "./data/questions.json";

export default function App() {
  // Persist unlocked tests in localStorage
  const [unlockedTests, setUnlockedTests] = useState(() => {
    const saved = localStorage.getItem("unlockedTests");
    return saved ? JSON.parse(saved) : [1]; // Test 1 unlocked by default
  });

  useEffect(() => {
    localStorage.setItem("unlockedTests", JSON.stringify(unlockedTests));
  }, [unlockedTests]);

  const unlockTest = (testId) => {
    if (!unlockedTests.includes(testId)) {
      setUnlockedTests([...unlockedTests, testId]);
    }
  };

  const [page, setPage] = useState("landing");
  const [selectedTest, setSelectedTest] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});

  const goToTestSelection = () => setPage("selection");

  const startQuiz = (testId) => {
    if (!unlockedTests.includes(testId)) {
      alert("You need to unlock this test before accessing it.");
      return;
    }
    setSelectedTest(testId);
    setPage("quiz");
  };

  const finishQuiz = (answers) => {
    setUserAnswers(answers);
    setPage("result");
  };

  const retakeQuiz = () => setPage("selection");

  const goBack = () => {
    if (page === "selection") setPage("landing");
    else if (page === "quiz") setPage("selection");
    else if (page === "result") setPage("selection");
  };

  const getQuestions = (testId) => questionsData[testId] || [];

  // Render pages
  switch (page) {
    case "landing":
      return <LandingPage goToTestSelection={goToTestSelection} />;
    case "selection":
      return (
        <TestSelectionPage
          startQuiz={startQuiz}
          goBack={goBack}
          unlockedTests={unlockedTests}
          unlockTest={unlockTest}
        />
      );
    case "quiz":
      return (
        <QuizPage
          questions={getQuestions(selectedTest)}
          finishQuiz={finishQuiz}
          goBack={goBack}
        />
      );
    case "result":
      return (
        <ResultPage
          questions={getQuestions(selectedTest)}
          userAnswers={userAnswers}
          retakeQuiz={retakeQuiz}
        />
      );
    default:
      return null;
  }
}
