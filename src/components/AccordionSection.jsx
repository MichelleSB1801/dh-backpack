import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function AccordionSection({ title, icon, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div style={{ marginBottom: 16 }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
          padding: "10px 12px",
          background: "#151515",
          borderRadius: 8,
          border: "1px solid #333",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {icon}
          <strong>{title}</strong>
        </div>

        <span style={{ opacity: 0.6 }}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </div>

      {open && <div style={{ padding: "10px 8px" }}>{children}</div>}
    </div>
  );
}