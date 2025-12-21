import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { type UserRequest, getUserById, deleteUser } from "../api/user";
import { type Wallet, getWalletByUserId, makeDeposit, makeWithdrawal } from "../api/wallet";

const Account: React.FC = () => {
  const { id } = useParams();
  const [user, setUser] = useState<UserRequest | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);
  const [depositAmount, setDepositAmount] = useState<number>(0);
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

    const loadWallet = async () => {
      try {
        const data = await getWalletByUserId(id);
        setWallet(data);
      } catch (err) {
        console.error("Error loading wallet:", err);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
    loadWallet();
  }, [id]);

  const withdrawToBank = async () => {
    if (!id || !wallet || wallet.balance <= 0){
      console.error("Unable to make withdrawal!");
      return;
    }

    try {
      await makeWithdrawal(id, wallet?.balance);
      setWallet({...wallet, balance: 0})
    } catch (err) {
      console.error("Error making withdrawal:", err);
    }
  }

  const depositToWallet = async () => {
    if (!id || !wallet || !depositAmount || depositAmount <= 0){
      console.error("Unable to make deposit!");
      return;
    }

    try {
      await makeDeposit(id, depositAmount);
      setWallet({...wallet, balance: wallet.balance + depositAmount});
      setDepositAmount(0);
    } catch (err) {
      console.error("Error making deposit:", err);
    }
  }

  const deleteAccount = async () => {
    if (!id){
      console.error("Unable delete user!");
    }

    try {
      await deleteUser(id);
      navigate("/login");
    } catch (err) {
      console.log("Error deleting user:", err);
    }
  }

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
      <p><strong>Balance:</strong> {wallet?.balance}</p>

      <div style={{ marginTop: 20 }}>
        <button 
          onClick={withdrawToBank} 
          style={{ width: "60%", marginTop: "20px" }}
        >
          Withdraw to Bank
        </button>

        <div style={{ marginTop: 20 }}>
          <input
            type="number"
            value={depositAmount}
            onChange={(e) => setDepositAmount(Number(e.target.value))}
            placeholder="Deposit amount"
            style={{ width: "60%", marginBottom: "10px" }}
          />

          <button
            onClick={depositToWallet}
            style={{ width: "60%" }}
          >
            Deposit
          </button>
        </div>

        <button 
          onClick={handleLogout} 
          style={{ width: "60%", marginTop: "20px" }}
        >
          Logout
        </button>

        <button 
          onClick={() => navigate("/")} 
          style={{ width: "60%", marginTop: "20px" }}
        >
          Home
        </button>

        <button 
          onClick={() => navigate("/rocket")} 
          style={{ width: "60%", marginTop: "20px" }}
        >
          Rocket Game
        </button>

        <button 
          onClick={deleteAccount} 
          style={{ width: "60%", marginTop: "20px" }}
        >
          Delete Account
        </button>
        
      </div>
    </div>
  );
};

export default Account;