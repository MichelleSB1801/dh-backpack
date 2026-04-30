import Backpack from "./Backpack";
import Stash from "./Stash";

export default function MemberView({
  backpack,
  stash,
  moveToBackpack,
  moveToStash,
  addItemToStash,
  partyId,
  playerId,
}) {
  return (
    <div style={{ padding: 20 }}>
      <h1>
        {partyId} - {playerId?.slice(0, 8)}...
      </h1>

      <div
        style={{
          display: "flex",
          gap: 40,
          alignItems: "flex-start",
        }}
      >
        {/* 🎒 Mochila */}
        <div style={{ flex: 1 }}>
          <Backpack backpack={backpack} onClick={moveToStash} />
        </div>

        {/* 🏠 Inventario */}
        <div style={{ flex: 2 }}>
          <Stash stash={stash} onClick={moveToBackpack} onAddItem={addItemToStash} />
        </div>
      </div>
    </div>
  );
}
