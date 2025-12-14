export default function LandingPage({ goToTestSelection }) {
  return (
    <div className="landing-hero">
      <div className="landing-content">
        <h1>Welcome to the KDP Quiz!</h1>
        <p>Test your knowledge and improve your KDP writing skills. Scan, start, and challenge yourself!</p>
        <button className="start-button" onClick={goToTestSelection}>
          Start Test
        </button>
      </div>
    </div>
  );
}
