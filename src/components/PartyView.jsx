import { useState } from "react";
import Backpack from "./Backpack";
import ItemCard from "./ItemCard";

export default function PartyView({ allPlayers, playerId }) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const playerList = Object.entries(allPlayers).map(([id, data]) => ({
    id,
    ...data,
  }));

  return (
    <div style={{ padding: 20 }}>
      <h2>Vista de Fiesta</h2>
      
      <div style={{ display: "flex", gap: 20 }}>
        {/* Lista de jugadores */}
        <div style={{ flex: 1, minWidth: 200 }}>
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
                {player.id === playerId ? "Tú" : "Jugador"}: {player.id.slice(0, 8)}...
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

        {/* Detalle del jugador seleccionado */}
        {selectedPlayer && allPlayers[selectedPlayer] && (
          <div style={{ flex: 3 }}>
            <div style={{ marginBottom: 30 }}>
              <h3>Mochila - {selectedPlayer === playerId ? "Tú" : "Jugador"}</h3>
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
