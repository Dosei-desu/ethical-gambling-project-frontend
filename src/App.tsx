import { useNavigate } from "react-router-dom";
import './App.css'

function App() {
  const navigate = useNavigate();

  return (
    <>
      <h1>Ethical Gambling</h1>
      <button onClick={() => navigate("/login")}>
        Log in
      </button>
    </>
  )
}

export default App;