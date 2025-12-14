import { useEffect, useRef, useState } from "react";
import p5 from "p5";
import sketch from "../sketches/sketch";
import { getBalanceByUserId, makeDeposit, makeWithdrawal } from "../api/wallet";
import type { GameResultRequest } from "../api/gameresult";
import { saveGameResult } from "../api/gameresult";

const RocketGame: React.FC = () => {
  const sketchRef = useRef<HTMLDivElement>(null);
  const userId = localStorage.getItem("userId");
  const [walletBalance, setWalletBalance] = useState<number>(0);

  useEffect(() => {
    if (!userId) return;

    (async () => {
      try {
        const balance = await getBalanceByUserId(userId);
        setWalletBalance(balance);
      } catch (err) {
        console.error("Failed to load balance:", err);
      }
    })();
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
    } catch (err) {
      console.error("Failed to save game result:", err);
    }
  };


  useEffect(() => {
    if (!sketchRef.current) return;

    const p5Instance = new p5((p) => sketch(p, getBalance, deposit, withdraw, saveResult), sketchRef.current);

    return () => p5Instance.remove();
  }, [getBalance]);

  return (
    <div style={{fontFamily: "arial"}}>
      <h1>Rocket Game</h1>
      <div ref={sketchRef} style={{ width: "100%", height: "80vh" }} />
    </div>
  );
};

export default RocketGame;