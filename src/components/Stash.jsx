import ItemCard from "./ItemCard";
import AccordionSection from "./AccordionSection";
import {
  Sword as SwordIcon,
  Package as PackageIcon,
  FlaskConical as FlaskIcon,
} from "lucide-react";
import ItemSelector from "./ItemSelector";
import { useState } from "react";

export default function Stash({ stash, onClick, onAddItem }) {
  const equipment = stash.filter(i => i.category === "equipment");
  const loot = stash.filter(i => i.category === "loot");

  const armor = equipment.filter(i => i.slot === "armor");
  const weapons = equipment.filter(i => i.type === "weapon");

  const items = loot.filter(i => i.type === "item");
  const consumables = loot.filter(i => i.type === "consumable");
  const [selectorOpen, setSelectorOpen] = useState(false);

  const renderSection = (title, items) => (
    <div style={{ marginBottom: 10 }}>
      <h4 style={{ marginBottom: 6 }}>{title}</h4>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {items.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            onClick={() => onClick(item.id)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <PackageIcon size={18} />
          Inventario
        </h2>
        <button 
          onClick={() => setSelectorOpen(true)}
          style={{
            background: "#333",
            border: "1px solid #555",
            cursor: "pointer",
            padding: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            borderRadius: 4,
            width: 24,
            height: 24,
            fontSize: 18,
            fontWeight: "bold"
          }}
        >
          +
        </button>
      </div>

      {/* ⚔️ EQUIPMENT */}
      <AccordionSection
        title="Equipment"
        icon={<SwordIcon size={16} />}
        defaultOpen={false}
      >
        {renderSection("Armor", armor)}
        {renderSection("Weapons", weapons)}
      </AccordionSection>

      {/* 🎒 LOOT */}
      <AccordionSection
        title="Loot"
        icon={<FlaskIcon size={16} />}
        defaultOpen={false}
      >
        {renderSection("Items", items)}
        {renderSection("Consumables", consumables)}
      </AccordionSection>
      {selectorOpen && (
        <ItemSelector
          onSelect={onAddItem}
          onClose={() => setSelectorOpen(false)}
        />
      )}
    </div>
  );
}