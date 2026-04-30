import { useItems } from "../hooks/useItems";
import ItemCard from "./ItemCard";
import { X as XIcon } from "lucide-react";

export default function ItemSelector({ onSelect, onClose }) {
  const items = useItems();

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.8)",
      padding: 40,
      overflow: "auto"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
      }}>
        <h2 style={{ margin: 0 }}>Seleccionar Item</h2>
      </div>
      <button
        onClick={onClose}
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          background: "#333",
          border: "1px solid #555",
          cursor: "pointer",
          padding: 8,
          display: "flex",
          alignItems: "center",
          color: "#fff",
          borderRadius: 4,
          zIndex: 1000
        }}
      >
        <XIcon size={24} />
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {items.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            onClick={() => {
              onSelect(item);
              onClose();
            }}
          />
        ))}
      </div>
    </div>
  );
}