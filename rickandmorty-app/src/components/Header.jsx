export default function Header() {
  return (
    <header
      style={{
        padding: "120px 40px", // aumenta altura do header
        textAlign: "center",
        backgroundImage: "url('https://pixelz.cc/wp-content/uploads/2018/08/rick-and-morty-characters-uhd-4k-wallpaper.jpg')",
        backgroundSize: "cover", // cobre todo o header
        backgroundPosition: "center center", // centraliza a imagem
        color: "white",
        textShadow: "2px 2px 5px rgba(0,0,0,0.8)",
        borderBottomLeftRadius: "15px",
        borderBottomRightRadius: "15px",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "3.5rem", fontFamily: "Arial, sans-serif", letterSpacing: "2px" }}>
        Rick and Morty Characters
      </h1>
    </header>
  );
}
