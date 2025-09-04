import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";

export default function CharacterList() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://rickandmortyapi.com/api/character");
      const data = await res.json();

      // buscar também o nome do último episódio
      const charactersWithEpisodes = await Promise.all(
        data.results.map(async (char) => {
          const lastEpisodeUrl = char.episode[char.episode.length - 1];
          const epRes = await fetch(lastEpisodeUrl);
          const epData = await epRes.json();
          return { ...char, lastEpisodeName: epData.name };
        })
      );

      setCharacters(charactersWithEpisodes);
    }
    fetchData();
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", padding: "20px" }}>
      {characters.map((c) => (
        <CharacterCard key={c.id} character={c} />
      ))}
    </div>
  );
}
