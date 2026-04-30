import { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, setDoc, onSnapshot } from "firebase/firestore";
import { auth } from "../firebase";
import { signInAnonymously, onAuthStateChanged } from "firebase/auth";

export const useParty = () => {
  const [partyId, setPartyId] = useState("default-party");
  const [playerId, setPlayerId] = useState(null);
  const [backpack, setBackpack] = useState(Array(9).fill(null));
  const [stash, setStash] = useState([]);
  const [allPlayers, setAllPlayers] = useState({});

  const addItemToStash = (item) => {
    const newStash = [...stash, { ...item }];
    savePlayer(backpack, newStash);
  };

  const moveToBackpack = (itemId) => {
    const itemIndex = stash.findIndex((i) => i.id === itemId);
    if (itemIndex === -1) return;

    const item = stash[itemIndex];

    const emptyIndex = backpack.findIndex((slot) => slot === null);
    if (emptyIndex === -1) return;

    const newBackpack = [...backpack];
    const newStash = [...stash];

    newBackpack[emptyIndex] = item;
    newStash.splice(itemIndex, 1);

    savePlayer(newBackpack, newStash);
  };

  const moveToStash = (slotIndex) => {
    const item = backpack[slotIndex];
    if (!item) return;

    const newBackpack = [...backpack];
    const newStash = [...stash];

    newBackpack[slotIndex] = null;
    newStash.push(item);

    savePlayer(newBackpack, newStash);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setPlayerId(user.uid);
      } else {
        signInAnonymously(auth);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setPartyId(params.get("party") || "default-party");
  }, []);

  useEffect(() => {
    if (!partyId || !playerId) return;

    const ref = doc(db, "parties", partyId);

    const unsub = onSnapshot(ref, (docSnap) => {
      const data = docSnap.data();

      // Actualizar todos los jugadores
      if (data?.players) {
        setAllPlayers(data.players);
      }

      const player = data?.players?.[playerId];

      if (player) {
        setBackpack(player.backpack);
        setStash(player.stash);
      } else {
        setDoc(
          ref,
          {
            players: {
              [playerId]: {
                backpack: Array(9).fill(null),
                stash: [],
              },
            },
          },
          { merge: true },
        );
      }
    });

    return () => unsub();
  }, [partyId, playerId]);

  const savePlayer = async (newBackpack, newStash) => {
    await setDoc(
      doc(db, "parties", partyId),
      {
        players: {
          [playerId]: {
            backpack: newBackpack,
            stash: newStash,
          },
        },
      },
      { merge: true },
    );
  };

  return {
    partyId,
    playerId,
    backpack,
    stash,
    allPlayers,
    savePlayer,
    moveToBackpack,
    moveToStash,
    addItemToStash
  };
};
