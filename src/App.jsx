import { useParty } from "./hooks/useParty";
import MemberView from "./components/MemberView";
import AdminDashboard from "./components/AdminDashboard";
import { useState, useEffect } from "react";

function App() {
  const {
    partyId,
    playerId,
    backpack,
    stash,
    allPlayers,
    moveToBackpack,
    moveToStash,
    addItemToStash,
  } = useParty();

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsAdmin(params.get("admin") === "true");
  }, []);

  return isAdmin ? (
    <AdminDashboard allPlayers={allPlayers} partyId={partyId} />
  ) : (
    <MemberView
      backpack={backpack}
      stash={stash}
      moveToBackpack={moveToBackpack}
      moveToStash={moveToStash}
      addItemToStash={addItemToStash}
      partyId={partyId}
      playerId={playerId}
    />
  );
}

export default App;