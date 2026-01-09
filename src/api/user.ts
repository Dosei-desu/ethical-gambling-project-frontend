export interface UserResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  ageCategory: string;
  selfExclusion: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
  ageCategory: string;
}

export interface LoginRequest {  
  username: string;
  password: string;
}

export interface LoginResponse {
  id: number;
}

export interface AgeCategoryResponse {
  ageCategory: string;
}

export interface ExclusionCheckResponse {
  check: boolean;
}

//User API calls

/*
 Fetch all users (Admin only)
 */
export async function getAllUsers(): Promise<UserResponse[]> {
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
export async function getUserById(id: string): Promise<UserResponse> {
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
export async function editUserPassword(id: string, newPassword: string): Promise<UserResponse> {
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
export async function editUserEmail(id: string, newEmail: string): Promise<UserResponse> {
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
export async function deleteUser(id: string): Promise<void> {
  const res = await fetch(`http://localhost:8080/api/user/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to delete user!");
}

/*
 Fetch age category by ID
 */
export async function getAgeCategoryById(id: string): Promise<AgeCategoryResponse> {
  const res = await fetch(`http://localhost:8080/api/user/${id}/age`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("User not found!");
  return res.json();
}

/*
 Fetch user exclusion status as a boolean by ID ("true" if there is no exclusion active)
 */
export async function isUserAllowedToPlay(id: string): Promise<ExclusionCheckResponse> {
  const res = await fetch(`http://localhost:8080/api/user/${id}/exclusion`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("User not found!");
  return res.json();
}

/*
 Edit exclusion status
 */
export async function editExclusionStatus(id: string, newExclusionStatus: string): Promise<UserResponse> {
  const res = await fetch(`http://localhost:8080/api/user/${id}/exclusion`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ newExclusionStatus }),
  });

  if (!res.ok) throw new Error("Unable to edit exclusion status!");
  return res.json();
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
): Promise<UserResponse> {
  const res = await fetch("http://localhost:8080/api/register", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registerRequest),
  });

  if (!res.ok) throw new Error("Registration failed!");
  return res.json();
}