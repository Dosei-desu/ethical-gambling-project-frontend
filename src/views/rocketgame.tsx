import { useEffect, useRef, useState } from "react";
import p5 from "p5";
import sketch from "../sketches/sketch";
import { getBalanceByUserId, makeDeposit, makeWithdrawal } from "../api/wallet";
import { type PublicGameResult, type GameResultRequest, saveGameResult, getLastTwentyByGame } from "../api/gameresult";
import { getAgeCategoryById, isUserAllowedToPlay } from "../api/user";

const RocketGame: React.FC = () => {
  const sketchRef = useRef<HTMLDivElement>(null);
  const userId = localStorage.getItem("userId");
  const [walletBalance, setWalletBalance] = useState<number>(0);
  const [lastTwenty, setLastTwenty] = useState<PublicGameResult[]>([]);
  const [ageCategory, setAgeCategory] = useState<string | null>(null);
  const [allowedToPlay, setAllowedToPlay] = useState<boolean>(true);

  const fetchLastTwenty = async () => {
    try {
      const list = await getLastTwentyByGame("ROCKET");
      setLastTwenty(list);
    } catch (err) { 
      console.error("Error making deposit:", err);
    }
  };

  useEffect(() => {
    if (!userId) return;

    (async () => {
      try {
        const { ageCategory: age } = await getAgeCategoryById(userId);
        setAgeCategory(age);

        if (age == "UNDERAGE") return;
        
        const balance = await getBalanceByUserId(userId);
        setWalletBalance(balance);

        const { check } = await isUserAllowedToPlay(userId);
        setAllowedToPlay(check);

        fetchLastTwenty();
      } catch (err) {
        console.error("Failed to load balance:", err);
      }
    })()
  }, [userId]);

  const getBalance = () => walletBalance;

  const deposit = async (amount: number) => {
    if (!userId) return;
    const newBalance = await makeDeposit(userId, amount);
    setWalletBalance(newBalance);
  };

  const withdraw = async (amount: number) => {
    if (!userId) return;
    const newBalance = await makeWithdrawal(userId, amount);
    setWalletBalance(newBalance);
  };

  const saveResult = async (gameResult: GameResultRequest) => {
    if (!userId) return;

    try {
      await saveGameResult(userId, gameResult);
      fetchLastTwenty();
    } catch (err) {
      console.error("Failed to save game result:", err);
    }
  };

  useEffect(() => {
    if (ageCategory == "UNDERAGE") return;
    if (!allowedToPlay) return;
    if (!sketchRef.current) return;

    const p5Instance = new p5((p) => sketch(p, getBalance, deposit, withdraw, saveResult), sketchRef.current);

    return () => p5Instance.remove();
  }, [getBalance, ageCategory, allowedToPlay]);

  //NOTE:
  //It may be a good idea to consider whether or not to keep the past game results list, as it may be manipulative
  //due to confirmation bias making players believe they have a greater chance of winning by noticing a 'pattern'
  //in the randomness

  if (!ageCategory) {
    return (
      <div>
        <h1>Rocket Game</h1>
        <p>Loading...</p>
      </div>
    ) 
  }

  if (ageCategory == "UNDERAGE" || !allowedToPlay) {
    return (
      <div>
        <h1>Rocket Game</h1>
        <p>You do not have access to this game.</p>
      </div>
    )
  }

  return (
    <div>
      <h1>Rocket Game</h1>
      <div style={{ display: "flex", height: "80%" }}>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <p><strong>Latest Game Results</strong></p>
          <table style={{ height: "80%", textAlign: "center", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {lastTwenty.map((item) => (
                <tr key={item.id}>
                  <td style={{ textAlign: "center" }}>{item.multiplierOutcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div ref={sketchRef} style={{ flex: 1, height: "80%" }} />
      </div>
    </div>
  );
};

export default RocketGame;