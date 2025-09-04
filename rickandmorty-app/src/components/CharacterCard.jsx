export default function CharacterCard({ character }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "10px", width: "250px" }}>
      <img src={character.image} alt={character.name} style={{ width: "100%", borderRadius: "10px" }} />
      <h2>{character.name}</h2>
      <p><strong>Status:</strong> {character.status}</p>
      <p><strong>Species:</strong> {character.species}</p>
      <p><strong>Gender:</strong> {character.gender}</p>
      <p><strong>Last Episode:</strong> {character.lastEpisodeName}</p>
    </div>
  );
}
