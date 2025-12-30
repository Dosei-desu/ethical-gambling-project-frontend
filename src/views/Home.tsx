import { useNavigate } from "react-router-dom";
import spaceship from "../../public/spaceship.png"
import blackjack from "../../public/blackjack.png"

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", padding: "2rem" }}>
      <h1>Ethical Gambling</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "5rem", marginTop: "5rem", flexWrap: "wrap" }} >

        <div 
          style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}
          onClick={() => navigate("/rocket")}
        >
          <img
            src={spaceship}
            style={{ width: "200px", height: "auto" }}
          />
          <span style={{ marginTop: "0.5rem", fontWeight: "bold", fontSize: "1.2rem" }}>
            Rocket Game
          </span>
        </div>

        <div 
          style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}
          onClick={() => navigate("/blackjack")}
        >
          <img
            src={blackjack}
            style={{ width: "200px", height: "auto" }}
          />
          <span style={{ marginTop: "0.5rem", fontWeight: "bold", fontSize: "1.2rem" }}>
            Blackjack
          </span>
        </div>
      </div>
    </div>
  )
}

export default Home;