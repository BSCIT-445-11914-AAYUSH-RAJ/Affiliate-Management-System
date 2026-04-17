import React, { createContext, useState, useEffect, useContext } from "react";
import api from "./api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔁 Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  // 🔐 Login
  const login = async (endpoint, data) => {
    const res = await api.post(endpoint, data);

    // assuming backend returns { user, token }
    localStorage.setItem("user", JSON.stringify(res.data.user));
    localStorage.setItem("token", res.data.token);

    setUser(res.data.user);
    return res;
  };

  // 🚪 Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout"); // optional if backend exists
    } catch (err) {
      console.log("Logout API failed, clearing local storage anyway");
    }

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

/* ✅ Hook */
export const useAuth = () => {
  return useContext(AuthContext);
};
