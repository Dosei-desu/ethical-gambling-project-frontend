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
      <div>
        <h2>About Ethical Gambling</h2>
        <p>
          This website was made to prove that it's possible to create an ethical gambling site
          by following ethical guidelines aimed to minimise the risk of causing addiction to form.
        </p>
        <p>
          The Danish "Center for Ludomani" was sought out for advice and some changes were made as
          a result of their feedback and ideas about things important to make gambling ethical.
          These changes include allowing users to self-exclude, having a link to ROFUS everywhere,
          pausing games after extended sessions of play, putting a ceiling on potential losses,
          and more.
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