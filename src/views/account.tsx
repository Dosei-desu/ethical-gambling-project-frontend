import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { type User, getUserById } from "../api/user";

const Account: React.FC = () => {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await getUserById(id);
        setUser(data);
      } catch (err) {
        console.error("Error loading user:", err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id]);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/login");
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Could not load user.</p>;

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Account</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Role:</strong> {user.role}</p>

      <div style={{ marginTop: 20 }}><button 
          onClick={handleLogout} 
          style={{ width: "60%", marginTop: "20px" }}
        >
          Logout
        </button>

        <button 
          onClick={() => navigate("/") } 
          style={{ width: "60%", marginTop: "20px" }}
        >
          Home
        </button>
        
      </div>
    </div>
  );
};

export default Account;