import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const setLogin = (email) => {
    const u = { email };
    localStorage.setItem("user", JSON.stringify(u));
    setUser(u);
    alert("Login Successful")
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    alert("Logout Successful")
  };

  return (
    <AuthContext.Provider value={{ user, setLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
