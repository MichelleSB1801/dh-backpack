import {
  Sword as SwordIcon,
  Shield as ShieldIcon,
  FlaskConical as FlaskIcon,
  Package as PackageIcon,
} from "lucide-react";

const getIcon = (item) => {
  if (item.type === "weapon") return <SwordIcon size={16} strokeWidth={1.5} />;
  if (item.type === "armor") return <ShieldIcon size={16} strokeWidth={1.5} />;
  if (item.type === "consumable") return <FlaskIcon size={16} strokeWidth={1.5} />;
  return <PackageIcon size={16} strokeWidth={1.5} />;
};

const getBorderColor = (item) => {
  if (item.type === "weapon") return "#3b82f6";     // azul
  if (item.type === "armor") return "#22c55e";      // verde
  if (item.type === "consumable") return "#f59e0b"; // naranja
  return "#2a2a2a";
};

export default function ItemCard({ item, onClick }) {
  return (
    <div
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.borderColor = "#555";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.borderColor = getBorderColor(item);
      }}
      style={{
        width: 110,
        minHeight: 85,
        border: `1px solid ${getBorderColor(item)}`,
        borderRadius: 12,
        padding: 10,
        background: "#141414",
        color: "white",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "all 0.15s ease",
      }}
    >
      {/* top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {getIcon(item)}
      </div>

      {/* name */}
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          marginTop: 8,
          lineHeight: "16px",
        }}
      >
        {item.name}
      </div>

      {/* subtype */}
      <div
        style={{
          fontSize: 10,
          opacity: 0.6,
          textTransform: "capitalize",
        }}
      >
        {item.type}
      </div>
    </div>
  );
}