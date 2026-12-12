import { createContext, useContext, useState } from "react";
import { loginRequest, registerRequest } from "../api.js";

const AuthContext = createContext(null);
const STORAGE_KEY = "mawaqeet-user";

function loadUser() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  function saveUser(newUser) {
    setUser(newUser);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  }

  async function login(username, password) {
    const data = await loginRequest(username, password);
    saveUser({
      id: data.id,
      username: data.username,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      image: data.image,
      token: data.accessToken,
    });
  }

  async function register({ firstName, lastName, email, username, password }) {
    // The service creates the account and returns it with a new id
    const data = await registerRequest({ firstName, lastName, email, username, password });
    saveUser({
      id: data.id,
      username: data.username,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      image: null,
      token: null,
    });
  }

  function logout() {
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
