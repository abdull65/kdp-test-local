import ChevronLeft from "../assets/icons/chevronLeft.svg";

export default function BackButton({ onClick, label = ChevronLeft }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "linear-gradient(to right, #3b82f6, #1e3a8a)",
        color: "white",
        border: "none",
        padding: "10px",
        height: "40px",
        width: "40px",
        borderRadius: "20px",
        cursor: "pointer",
        fontWeight: 600,
        transition: "transform 0.2s, box-shadow 0.2s",
        marginBottom: "20px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <img src={label} alt="chevron left icon" height={20} width={20} />
    </button>
  );
}
