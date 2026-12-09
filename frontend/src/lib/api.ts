const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

export function setAdminToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("admin_token", token);
  }
}

export function clearAdminToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("admin_token");
  }
}

export function getCustomerToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("customer_token");
  const expiresAt = localStorage.getItem("customer_token_expires_at");
  if (!token) return null;
  if (expiresAt && Date.now() > Number(expiresAt)) {
    clearCustomerToken();
    return null;
  }
  return token;
}

export function setCustomerToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("customer_token", token);
    localStorage.setItem(
      "customer_token_expires_at",
      String(Date.now() + SEVEN_DAYS_MS)
    );
  }
}

export function clearCustomerToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("customer_token");
    localStorage.removeItem("customer_token_expires_at");
  }
}

function isAdminProtectedRequest(path: string, method: string): boolean {
  if (path.startsWith("/auth/me")) return true;
  if (path.startsWith("/orders") && method !== "POST") return true;
  if (path.startsWith("/products") && method !== "GET") return true;
  return false;
}

function isCustomerProtectedRequest(path: string): boolean {
  return path.startsWith("/customer");
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (isAdminProtectedRequest(path, method) && !headers.Authorization) {
    const adminToken = getAdminToken();
    if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
  } else if (isCustomerProtectedRequest(path) && !headers.Authorization) {
    const customerToken = getCustomerToken();
    if (customerToken) headers.Authorization = `Bearer ${customerToken}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const text = await response.text();
  let data: { message?: string } = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: response.statusText || "Unexpected server response" };
    }
  }

  if (!response.ok) {
    if (response.status === 401 && typeof window !== "undefined") {
      if (isAdminProtectedRequest(path, method)) {
        clearAdminToken();
        window.location.href = "/admin/login";
      } else if (isCustomerProtectedRequest(path)) {
        clearCustomerToken();
        window.location.href = "/login";
      }
    }
    throw new Error(data.message || "API request failed");
  }

  return data as T;
}
