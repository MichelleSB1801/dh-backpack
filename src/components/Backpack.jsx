import Slot from "./Slot";
import { Backpack as BackpackIcon } from "lucide-react";

export default function Backpack({ backpack, onClick, readOnly = false }) {
  return (
    <div>
      <h2><BackpackIcon size={18} /> Mochila</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 100px)",
          gap: 10,
        }}
      >
        {backpack.map((item, i) => (
          <Slot
            key={i}
            item={item}
            onClick={() => !readOnly && onClick(i)} // 👈 moveToStash
          />
        ))}
      </div>
    </div>
  );
}