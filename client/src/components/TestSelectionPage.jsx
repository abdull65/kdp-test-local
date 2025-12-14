import { useState } from "react";
import BackButton from "./BackButton";

export default function TestSelectionPage({ startQuiz, goBack, unlockedTests, unlockTest }) {
  const [showModal, setShowModal] = useState(false);
  const [currentTest, setCurrentTest] = useState(null);
  const [purchaseCode, setPurchaseCode] = useState("");

  const tests = [
    { id: 1, name: "Test 1: Basics of KDP" },
    { id: 2, name: "Test 2: Formatting & Publishing" },
    { id: 3, name: "Test 3: Marketing & Sales" },
  ];

  const handleTestClick = (test) => {
    const isUnlocked = unlockedTests.includes(test.id);
    if (isUnlocked) startQuiz(test.id);
    else {
      setCurrentTest(test.id);
      setPurchaseCode("");
      setShowModal(true);
    }
  };

  const handleSubmitCode = async () => {
  try {
    const res = await fetch("http://localhost:4000/api/unlock", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: purchaseCode,
        testId: currentTest,
      }),
    });

    console.log("RESPONSE STATUS:", res.status);

    const data = await res.json();
    console.log("RESPONSE DATA:", data);

    if (data.success) {
      unlockTest(currentTest);
      alert("Test unlocked successfully!");
      setShowModal(false);
    } else {
      alert("Invalid purchase code");
    }
  } catch (err) {
    console.error("FRONTEND FETCH ERROR:", err);
    alert("Could not reach server");
  }
};


  return (
    <div className="container test-selection">
      <BackButton onClick={goBack} />
      <h1>Select a Test</h1>
      <p>Choose the quiz you want to take</p>

      <div className="test-list">
        {tests.map((test) => {
          const isUnlocked = unlockedTests.includes(test.id);
          return (
            <div key={test.id} style={{ marginBottom: "15px", width: "400px", }}>
              <button
                onClick={() => handleTestClick(test)}
                className={`select-button ${isUnlocked ? "" : "locked"}`}
              >
                {test.name} {isUnlocked ? "" : "(Locked)"}
              </button>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Enter Test Code</h2>
            <input
              type="text"
              placeholder="Enter code here"
              value={purchaseCode}
              onChange={(e) => setPurchaseCode(e.target.value)}
            />
            <div style={{ marginTop: "15px" }}>
              <button onClick={handleSubmitCode}>Submit</button>
              <button onClick={() => setShowModal(false)} style={{ marginLeft: "10px" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
