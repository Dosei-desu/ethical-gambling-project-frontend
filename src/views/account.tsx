import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { type UserResponse, getUserById, editUserEmail, isUserAllowedToPlay,
              editUserPassword, deleteUser, editExclusionStatus } from "../api/user";
import { type Wallet, type TransactionDTO, getWalletByUserId, 
              makeDeposit, makeWithdrawal, getTransactionsByWalletId, } from "../api/wallet";

const Account: React.FC = () => {
  const { id } = useParams();
  const [user, setUser] = useState<UserResponse | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);
  const [depositAmount, setDepositAmount] = useState<number>(0);
  const [newEmail, setNewEmail] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [exclusionStatus, setExclusionStatus] = useState<string>("");
  const [transactions, setTransactions] = useState<TransactionDTO[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await getUserById(id); //i have no idea why "id" shows up as an error only in this file... I mean, it works
        isUserAllowedToPlay(id);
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
    };

    loadUser();
    loadWallet();
  }, [id, user]);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const data = await getTransactionsByWalletId(id, wallet?.id);
        setTransactions(data);
      } catch (err) {
        console.error("Error loading transactions:", err);
      }
    };

    loadTransactions();
  }, [wallet?.balance]);

  const withdrawToBank = async () => {
    if (!id || !wallet || wallet.balance <= 0) {
      console.error("Unable to make withdrawal!");
      return;
    }

    try {
      await makeWithdrawal(id, wallet?.balance);
      setWallet({...wallet, balance: 0});
    } catch (err) {
      console.error("Error making withdrawal:", err);
    }
  };

  const depositToWallet = async () => {
    if (!id || !wallet || !depositAmount || depositAmount <= 0) {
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
  };

  const changeEmail = async () => {
    if (!id || !user || newEmail == "") {
      console.error("Unable to update email!");
      return;
    }

    try {
      const data = await editUserEmail(id, newEmail);
      setUser(data);
      setNewEmail("");
    } catch (err) { //throws error if email is already taken
      console.error("Error updating email:", err);
    }
  };

  const changePassword = async () => {
    if (!id || !user || newPassword == "") {
      console.error("Unable to update password!");
      return;
    }

    try {
      const data = await editUserPassword(id, newPassword);
      setUser(data);
      setNewPassword("");
    } catch (err) {
      console.error("Error updating password:", err);
    }
  };

  const changeExclusionStatus = async () => {
    if (!id || !user || exclusionStatus == "NONE") {
      return;
    }

    try {
      const data = await editExclusionStatus(id, exclusionStatus);
      setUser(data);
    } catch (err) {
      console.error("Error updating exclusion status:", err);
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
  };

  if (loading){
    return <p>Loading...</p>;
  };

  if (!user){
    return <p>Could not load user.</p>;
  };

  //TODO: make enums normal text
  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Account</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Age category:</strong> {user.ageCategory}</p>
      <p><strong>Exclusion status:</strong> {user.selfExclusion}</p>
      <p><strong>Balance:</strong> {wallet?.balance}</p>

      <div style={{ marginTop: 20 }}>
        <button 
          onClick={withdrawToBank} //pulls all money out of balance
          style={{ width: "60%", marginTop: "20px" }}
        >
          Withdraw to Bank
        </button>

        <div style={{ marginTop: 20 }}>
          <input
            type="number"
            value={depositAmount}
            //adds money to existing balance
            //TODO: add limiter on deposits
            onChange={e => setDepositAmount(Number(e.target.value))}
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

        <div style={{ marginTop: 20 }}>
          <input
            type="email"
            value={newEmail}
            onChange={e => setNewEmail(e.target.value)}
            placeholder="New email"
            style={{ width: "60%", marginBottom: "10px" }}
          />

          <button
            onClick={changeEmail}
            style={{ width: "60%" }}
          >
            Update
          </button>
        </div>

        {user.selfExclusion == "NONE" && (
          <div style={{ marginTop: 20 }}>
            <select
              value={exclusionStatus}
              onChange={(e) => setExclusionStatus(e.target.value)}
              style={{ width: "60%", marginBottom: "10px" }}
            >
              <option value="" disabled>
                Select self-exclusion period
              </option>
              <option value="ONE_DAY">1 Day</option>
              <option value="ONE_WEEK">1 Week</option>
              <option value="ONE_MONTH">1 Month</option>
              <option value="PERMANENT">Permanent</option>
            </select>

            <button
              onClick={changeExclusionStatus}
              style={{ width: "60%" }}
            >
              Confirm
            </button>
          </div>
        )}

        <div style={{ marginTop: 20 }}>
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="New password"
            style={{ width: "60%", marginBottom: "10px" }}
          />

          <button
            onClick={changePassword}
            style={{ width: "60%" }}
          >
            Update
          </button>
        </div>

        <button 
          onClick={deleteAccount} 
          style={{ width: "60%", marginTop: "20px", color: "red" }}
        >
          Delete Account
        </button>

        <p><strong>Account Transactions</strong></p>
        <table style={{ width: "100%"}}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Transaction</th>
            </tr>
          </thead>
          <tbody>
            {[...transactions]
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((t, index) => (
                <tr key={index}>
                  <td>{new Date(t.date).toLocaleString()}</td>
                  <td>{t.transaction}</td>
                </tr>
              ))}
          </tbody>
        </table>
        
      </div>
    </div>
  );
};

export default Account;