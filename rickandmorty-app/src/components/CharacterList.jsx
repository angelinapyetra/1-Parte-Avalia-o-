import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";

export default function CharacterList() {
  const [character, setCharacter] = useState(null);
  const [currentId, setCurrentId] = useState(1); // começa no personagem 1

  async function fetchCharacter(id) {
    const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
    const data = await res.json();

    const lastEpisodeUrl = data.episode[data.episode.length - 1];
    const epRes = await fetch(lastEpisodeUrl);
    const epData = await epRes.json();

    setCharacter({ ...data, lastEpisodeName: epData.name });
  }

  useEffect(() => {
    fetchCharacter(currentId);
  }, [currentId]);

  function handleNextCharacter() {
    const randomId = Math.floor(Math.random() * 826) + 1; 
    setCurrentId(randomId);
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      {character ? <CharacterCard character={character} /> : <p>Loading...</p>}
      <button
        onClick={handleNextCharacter}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Trocar de personagem
      </button>
    </div>
  );
}
