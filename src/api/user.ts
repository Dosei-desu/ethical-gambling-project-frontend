export interface User {
  id: number;
  username: string;
  role: string;
}

/*
 Fetch user by ID from backend
 */
export async function getUserById(id?: string) {
  if (!id) throw new Error("Missing ID");

  const res = await fetch(`http://localhost:8080/api/user/${id}`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Unauthorized");
  return res.json();
}