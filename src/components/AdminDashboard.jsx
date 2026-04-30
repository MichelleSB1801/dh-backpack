import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import Backpack from "./Backpack";
import ItemCard from "./ItemCard";

export default function AdminDashboard({ allPlayers, partyId }) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [form, setForm] = useState({
    name: "",
    type: "weapon",
    category: "equipment",
    slot: "primary",
  });

  const playerList = Object.entries(allPlayers).map(([id, data]) => ({
    id,
    ...data,
  }));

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
      alert("Error al crear item");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🛠 Panel de DM - {partyId}</h1>

      <div style={{ display: "flex", gap: 40 }}>
        {/* Panel de creación de items */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <div
            style={{
              background: "#1a1a1a",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #333",
              marginBottom: 30,
            }}
          >
            <h2 style={{ marginTop: 0 }}>Crear Item</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                name="name"
                placeholder="Nombre del item"
                value={form.name}
                onChange={handleChange}
                style={{
                  padding: 8,
                  background: "#2a2a2a",
                  border: "1px solid #444",
                  color: "#fff",
                  borderRadius: 4,
                }}
              />

              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                style={{
                  padding: 8,
                  background: "#2a2a2a",
                  border: "1px solid #444",
                  color: "#fff",
                  borderRadius: 4,
                }}
              >
                <option value="weapon">Weapon</option>
                <option value="armor">Armor</option>
                <option value="consumable">Consumable</option>
                <option value="item">Item</option>
              </select>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                style={{
                  padding: 8,
                  background: "#2a2a2a",
                  border: "1px solid #444",
                  color: "#fff",
                  borderRadius: 4,
                }}
              >
                <option value="equipment">Equipment</option>
                <option value="loot">Loot</option>
              </select>

              <select
                name="slot"
                value={form.slot}
                onChange={handleChange}
                style={{
                  padding: 8,
                  background: "#2a2a2a",
                  border: "1px solid #444",
                  color: "#fff",
                  borderRadius: 4,
                }}
              >
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="armor">Armor</option>
                <option value="">None</option>
              </select>

              <button
                onClick={handleSubmit}
                style={{
                  padding: 10,
                  background: "#444",
                  border: "1px solid #555",
                  color: "#fff",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Crear Item
              </button>
            </div>
          </div>

          {/* Lista de jugadores */}
          <h3>Jugadores</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {playerList.map((player) => (
              <button
                key={player.id}
                onClick={() => setSelectedPlayer(player.id)}
                style={{
                  padding: 12,
                  background:
                    selectedPlayer === player.id ? "#444" : "#333",
                  border: "1px solid #555",
                  color: "#fff",
                  cursor: "pointer",
                  borderRadius: 4,
                  textAlign: "left",
                  wordBreak: "break-all",
                  fontSize: 12,
                }}
              >
                <div style={{ fontWeight: "bold" }}>{player.id.slice(0, 8)}...</div>
                {player.backpack?.filter(Boolean).length > 0 && (
                  <div style={{ fontSize: 10, marginTop: 4, opacity: 0.7 }}>
                    Mochila: {player.backpack.filter(Boolean).length}/9
                  </div>
                )}
                {player.stash?.length > 0 && (
                  <div style={{ fontSize: 10, opacity: 0.7 }}>
                    Inv: {player.stash.length}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Vista del jugador seleccionado */}
        {selectedPlayer && allPlayers[selectedPlayer] && (
          <div style={{ flex: 2 }}>
            <h2>Inventario de {selectedPlayer.slice(0, 8)}...</h2>

            <div style={{ marginBottom: 30 }}>
              <h3>Mochila</h3>
              <Backpack
                backpack={allPlayers[selectedPlayer].backpack}
                onClick={() => {}}
                readOnly={true}
              />
            </div>

            <div>
              <h3>Inventario</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {allPlayers[selectedPlayer].stash?.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onClick={() => {}}
                  />
                ))}
                {!allPlayers[selectedPlayer].stash || allPlayers[selectedPlayer].stash.length === 0 && (
                  <p style={{ color: "#888" }}>Vacío</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
