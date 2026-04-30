import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function AdminPanel() {
  const [form, setForm] = useState({
    name: "",
    type: "weapon",
    category: "equipment",
    slot: "primary",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (!form.name) return alert("Nombre requerido");

    try {
      await addDoc(collection(db, "items"), form);

      alert("Item creado 🔥");

      setForm({
        name: "",
        type: "weapon",
        category: "equipment",
        slot: "primary",
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20, background: "#111", borderRadius: 10 }}>
      <h2>🛠 Admin Panel</h2>

      <input
        name="name"
        placeholder="Nombre del item"
        value={form.name}
        onChange={handleChange}
      />

      <select name="type" value={form.type} onChange={handleChange}>
        <option value="weapon">Weapon</option>
        <option value="armor">Armor</option>
        <option value="consumable">Consumable</option>
        <option value="item">Item</option>
      </select>

      <select name="category" value={form.category} onChange={handleChange}>
        <option value="equipment">Equipment</option>
        <option value="loot">Loot</option>
      </select>

      <select name="slot" value={form.slot} onChange={handleChange}>
        <option value="primary">Primary</option>
        <option value="secondary">Secondary</option>
        <option value="armor">Armor</option>
        <option value="">None</option>
      </select>

      <button onClick={handleSubmit}>Crear Item</button>
    </div>
  );
}