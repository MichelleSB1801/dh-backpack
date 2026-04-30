export default function Slot({ item, onClick }) {
  return (
    <div
      onClick={() => { console.log("CLICK SLOT", item); onClick && onClick(); }}
      style={{
        width: 100,
        height: 100,
        border: "2px solid #555",
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        background: item ? "#2a2a2a" : "#111",
        color: "white",
        userSelect: "none",
        transition: "0.2s",
      }}
    >
      {item ? item.name : "+"}
    </div>
  );
}