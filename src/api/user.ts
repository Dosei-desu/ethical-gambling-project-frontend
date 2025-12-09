export interface User {
  id: number;
  username: string;
  role: string;
}

/*
 Fetch all users (Admin only)
 */
export async function getAllUsers(): Promise<User[]> {
  const res = await fetch(`http://localhost:8080/api/users`, {
    method: "GET",
    credentials: "include",
  });

  return res.json();
}

/*
 Fetch user by ID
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

/*
 Edit user password
 */
export async function editUserPassword(id: number, newPassword: string): Promise<User> {
  const res = await fetch(`http://localhost:8080/api/user/${id}/password`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ newPassword }),
  });

  return res.json();
}

/*
 Edit user email
 */
export async function editUserEmail(id: number, newEmail: string): Promise<User> {
  const res = await fetch(`http://localhost:8080/api/user/${id}/email`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ newEmail }),
  });

  return res.json();
}

/*
 Delete user
 */
export async function deleteUser(id: number): Promise<void> {
  await fetch(`http://localhost:8080/api/user/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
}