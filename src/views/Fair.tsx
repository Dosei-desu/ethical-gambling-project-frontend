import { useEffect, useState } from "react";
import { getLastTwenty, type PublicGameResult } from "../api/gameresult";



const About: React.FC = () => {

  const [lastTwenty, setLastTwenty] = useState<PublicGameResult[]>([]);

  useEffect(() => {
    const fetchLastTwenty = async () => {
      try {
        const list = await getLastTwenty();
        setLastTwenty(list);
      } catch (err) { 
        console.error("Error making deposit:", err);
      }
    }

    fetchLastTwenty();

    const interval = setInterval(fetchLastTwenty, 5000);

    return () => clearInterval(interval);
  }, [])

  //reformatting enums to not be all-CAPS
  const formatGameType = (type: string) => {
    switch (type) {
      case "ROCKET":
        return "Rocket Game";

      case "BLACKJACK":
        return "Blackjack";

      default:
        return type;
    }
  };

  const formatGameOutcome = (type: string) => {
    switch (type) {
      case "WIN":
        return "Win";

      case "LOSS":
        return "Loss";

      default:
        return type;
    }
  }
  

  return (
    <div>
      <div style={{ textAlign: "left"}}>
        <h2 style={{ textAlign: "center"}}>Provably Fair</h2>
        <p>
          The Ethical Gambling site uses a provably fair algorith to determine game outcomes. This
          works by having a deterministic algorithm controlled by a seed. If the seed is known, the
          outcome is known.
        </p>
        <p>The RNG Class:</p>
        <div style={{ justifyContent: "center" }}>
          <pre style={{ textAlign: "left", borderRadius: "8px" }}>
            <code>
              {`
              export default class RNG {
                private m: number;
                private a: number;
                private c: number;
                private state: number;

                constructor(seed: number) {
                  // LCG using GCC's constants
                  this.m = 0x80000000; // 2**31;
                  this.a = 1103515245;
                  this.c = 12345;

                  this.state = seed ? seed : Math.floor(Math.random() * (this.m - 1));
                }
                
                nextInt() {
                  this.state = (this.a * this.state + this.c) % this.m;
                  return this.state;
                }

                nextRange(start: number, end: number) {
                  var rangeSize = end - start;
                  var randomUnder1 = this.nextInt() / this.m;
                  return start + Math.floor(randomUnder1 * rangeSize);
                }
              }
              `}
            </code>
          </pre>
        </div>
        <p>How it's used in the games:</p>
        <div style={{  justifyContent: "center" }}>
          <pre style={{ textAlign: "left", borderRadius: "8px" }}>
            <code>
              {`
              seed = Math.random() * 1000;
              outcome = new RNG(seed).nextRange(10,100) / 10;
              `}
            </code>
          </pre>
        </div>
        
        <p>
          The following table shows the 20 most recent games with the game types, durations of the games, the actual 
          outcome determined by the algorithm shown above, the outcome for the player, and the seed that determined the
          actual outcome.
        </p>
      </div>

      <p><strong>Latest Game Results</strong></p>
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Game Type</th>
            <th>Duration</th>
            <th>Multiplier Outcome</th>
            <th>Player Outcome</th>
            <th>Game Seed</th>
          </tr>
        </thead>
        <tbody>
          {lastTwenty.map((item) => (
            <tr key={item.id}>
              <td>{new Date(item.createdAt).toLocaleString()}</td>
              <td>{formatGameType(item.gameType)}</td>
              <td>{item.gameDuration} seconds</td>
              <td>{item.multiplierOutcome}</td>
              <td>{formatGameOutcome(item.gameOutcome)}</td>
              <td>{item.gameSeed}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default About;