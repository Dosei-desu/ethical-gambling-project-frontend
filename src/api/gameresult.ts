export interface GameResult {
  id: number;
  createdAt: string;
  gameType: string;           //enum that includes "ROCKET" / "BLACKJACK"
  gameSeed: number;
  gameDuration: number;
  multiplierOutcome: string;
  userId: number;
  gameOutcome: string;        //enum that includes "WIN" / "LOSS"
  playerMultiplier: string;
  playerBet: number;
  transactionAmount: string;
}

export interface PublicGameResult { //Doesn't show userId, which would probably be a security risk
  id: number;
  createdAt: string;
  gameType: string;           //enum that includes "ROCKET" / "BLACKJACK"
  gameSeed: number;
  gameDuration: number;
  multiplierOutcome: string;
  gameOutcome: string;        //enum that includes "WIN" / "LOSS"
  playerMultiplier: string;
  playerBet: number;
  transactionAmount: string;
}

export interface GameResultRequest {
  gameType: string;
  gameSeed: number;
  gameDuration: number;
  multiplierOutcome: string;
  gameOutcome: string;
  playerMultiplier: string;
  playerBet: number;
  transactionAmount: string;
}

/*
 Fetch all game results (admin only)
 */
export async function getAllGameResults(): Promise<GameResult[]> {
  const res = await fetch(`http://localhost:8080/api/gameresults`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("No game results found!");
  return res.json();
}

/*
 Fetch last 20 game results (public)
 */
export async function getLastTwenty(): Promise<GameResult[]> {
  const res = await fetch(`http://localhost:8080/api/gameresults/lasttwenty`, {
    method: "GET"
  });

  if (!res.ok) throw new Error("No game results found!");
  return res.json();
}

/*
 Fetch last 20 game results for specific game (public)
 */
export async function getLastTwentyByGame(gameType: string): Promise<GameResult[]> {
  const res = await fetch(`http://localhost:8080/api/gameresults/lasttwenty/${gameType}`, {
    method: "GET"
  });

  if (!res.ok) throw new Error("No game results found!");
  return res.json();
}

/*
 Find game result by ID (admin only)
 */
export async function getGameResultById(id: string): Promise<GameResult> {
  const res = await fetch(`http://localhost:8080/api/gameresult/${id}`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Game result not found!");
  return res.json();
}

/*
 Fetch all game results by user ID (admin or related user only)
 */
export async function getGameResultsByUserId(userId: string): Promise<GameResult[]> {
  const res = await fetch(`http://localhost:8080/api/user/${userId}/gameresults`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("No game results found!");
  return res.json();
}

/*
 Save a new game result for a user (admin or related user only)
 */
export async function saveGameResult(
  userId: string,
  gameResultRequest: GameResultRequest
): Promise<void> {
  const res = await fetch(`http://localhost:8080/api/user/${userId}/gameresult`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(gameResultRequest),
  });

  if (!res.ok) throw new Error("Failed to save game result!");
}