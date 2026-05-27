const API = "http://localhost:2004";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      (data as { message?: string }).message ?? "Error on request",
    );
  }

  return data as T;
}

export type User = { id: string; name: string; email: string };

export function register(name: string, email: string, password: string) {
  return request<{ user: User }>("/api/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}

export function login(email: string, password: string) {
  return request<{ user: User }>("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function logout() {
  return fetch(`${API}/api/logout`, {
    method: "POST",
    credentials: "include",
  });
}

export function me() {
  return request<{ user: User }>("/api/me");
}
