import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Ethical Gambling</h1>
      <button onClick={() => navigate("/login")}>
        Log in
      </button>
    </div>
  )
}

export default Home;