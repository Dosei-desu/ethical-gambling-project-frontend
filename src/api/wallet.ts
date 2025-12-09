// --- DTOs matching backend ---

export interface TransactionDTO {
  walletId: number;
  transaction: string;
  date: string; // SQL Timestamp → ISO string
}

export interface Wallet {
  id: number;
  balance: number;
  transactions: TransactionDTO[];
}

export interface BalanceRequest {
  amount: number;
}

//Wallet API calls

/*
 Fetch all wallets (admin only)
 */
export async function getAllWallets(): Promise<Wallet[]> {
  const res = await fetch("http://localhost:8080/api/wallets", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Unauthorized or failed to fetch wallets");
  return res.json();
}

/*
 Find wallet by wallet ID (admin only)
 */
export async function getWalletById(id: number): Promise<Wallet> {
  const res = await fetch(`http://localhost:8080/api/wallet/${id}`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Wallet not found");
  return res.json();
}

/*
 Fetch wallet by user ID
 */
export async function getWalletByUserId(userId?: string): Promise<Wallet> {
  const res = await fetch(`http://localhost:8080/api/user/${userId}/wallet`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Wallet not found");
  return res.json();
}

/*
 Fetch wallet balance
 */
export async function getBalanceByUserId(userId: number): Promise<number> {
  const res = await fetch(`http://localhost:8080/api/user/${userId}/balance`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Balance not found");
  return res.json();
}

/*
 Make withdrawal
 */
export async function makeWithdrawal(userId: number, amount: number): Promise<number> {
  const res = await fetch(`http://localhost:8080/api/user/${userId}/withdrawal`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount }),
  });

  if (!res.ok) throw new Error("Withdrawal failed");
  return res.json();
}

/*
 Make deposit
 */
export async function makeDeposit(userId: number, amount: number): Promise<number> {
  const res = await fetch(`http://localhost:8080/api/user/${userId}/deposit`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount }),
  });

  if (!res.ok) throw new Error("Deposit failed");
  return res.json();
}


//Transactions

/*
 Fetch all transactions (admin only)
 */
export async function getAllTransactions(): Promise<TransactionDTO[]> {
  const res = await fetch(`http://localhost:8080/api/transactions`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Unauthorized or failed to fetch transactions");
  return res.json();
}

/*
 Fetch transactions by wallet id
 */
export async function getTransactionsByWallet(
  userId: number,
  walletId: number
): Promise<TransactionDTO[]> {
  const res = await fetch(
    `http://localhost:8080/api/user/${userId}/wallet/${walletId}/transactions`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  if (!res.ok) throw new Error("Failed to fetch transactions");
  return res.json();
}