export interface UserRequest {
  id: number;
  username: string;
  email: string;
  role: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
}

export interface LoginRequest {  
  username: string;
  password: string;
}

export interface LoginResponse {
  id: number;
}

//User API calls

/*
 Fetch all users (Admin only)
 */
export async function getAllUsers(): Promise<UserRequest[]> {
  const res = await fetch(`http://localhost:8080/api/users`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("No users found!");
  return res.json();
}

/*
 Fetch user by ID
 */
export async function getUserById(id: string) {
  const res = await fetch(`http://localhost:8080/api/user/${id}`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("User not found!");
  return res.json();
}

/*
 Edit user password
 */
export async function editUserPassword(id: number, newPassword: string): Promise<UserRequest> {
  const res = await fetch(`http://localhost:8080/api/user/${id}/password`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ newPassword }),
  });

  if (!res.ok) throw new Error("Unable to edit password!");
  return res.json();
}

/*
 Edit user email
 */
export async function editUserEmail(id: number, newEmail: string): Promise<UserRequest> {
  const res = await fetch(`http://localhost:8080/api/user/${id}/email`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ newEmail }),
  });

  if (!res.ok) throw new Error("Unable to edit email!");
  return res.json();
}

/*
 Delete user
 */
export async function deleteUser(id: number): Promise<void> {
  const res = await fetch(`http://localhost:8080/api/user/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to delete user!");
}

//Login API calls

/*
 Log in user
 */
export async function login(
  loginRequest: LoginRequest
): Promise<LoginResponse> {
  const res = await fetch("http://localhost:8080/api/login", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginRequest),
  });

  if (!res.ok) throw new Error("Invalid username or password!");

  return res.json();
}

/*
 Register new user
 */
export async function register(
  registerRequest: RegisterRequest
): Promise<UserRequest> {
  const res = await fetch("http://localhost:8080/api/register", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registerRequest),
  });

  if (!res.ok) throw new Error("Registration failed!");
  return res.json();
}