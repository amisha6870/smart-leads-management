import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import axios from "axios";

import api from "../services/api";
import { useMockBackend } from "../config/env";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "sales";
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

function mockToken(): string {
  return `mock-${crypto.randomUUID()}`;
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem("token")
  );

  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (
    email: string,
    password: string
  ) => {
    if (useMockBackend()) {
      if (!email.trim() || !password) {
        throw new Error("Email and password are required.");
      }
      const u: User = {
        id: "mock-user",
        name: email.split("@")[0] || "User",
        email: email.trim(),
        role: email.toLowerCase().includes("admin")
          ? "admin"
          : "sales",
      };
      const t = mockToken();
      localStorage.setItem("token", t);
      localStorage.setItem("user", JSON.stringify(u));
      setToken(t);
      setUser(u);
      return;
    }

    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { token: nextToken, user: nextUser } =
      response.data;

    localStorage.setItem("token", nextToken);
    localStorage.setItem(
      "user",
      JSON.stringify(nextUser)
    );

    setToken(nextToken);
    setUser(nextUser);
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    if (useMockBackend()) {
      if (
        !name.trim() ||
        !email.trim() ||
        !password
      ) {
        throw new Error(
          "Name, email, and password are required."
        );
      }
      const u: User = {
        id: "mock-user",
        name: name.trim(),
        email: email.trim(),
        role: "sales",
      };
      const t = mockToken();
      localStorage.setItem("token", t);
      localStorage.setItem("user", JSON.stringify(u));
      setToken(t);
      setUser(u);
      return;
    }

    const response = await api.post(
      "/auth/register",
      {
        name,
        email,
        password,
      }
    );

    const { token: nextToken, user: nextUser } =
      response.data;

    localStorage.setItem("token", nextToken);
    localStorage.setItem(
      "user",
      JSON.stringify(nextUser)
    );

    setToken(nextToken);
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

export function getAuthErrorMessage(
  err: unknown
): string {
  if (axios.isAxiosError(err)) {
    const msg =
      (err.response?.data as { message?: string })
        ?.message ||
      (typeof err.response?.data === "string"
        ? err.response.data
        : null);
    if (msg) return msg;
    if (err.response?.status === 401) {
      return "Invalid email or password.";
    }
    if (err.code === "ERR_NETWORK") {
      return "Cannot reach the server. Set VITE_USE_MOCK=true in .env or start your API.";
    }
  }
  if (err instanceof Error) return err.message;
  return "Something went wrong. Please try again.";
}
