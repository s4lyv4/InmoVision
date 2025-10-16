import { createContext, useContext, useState, ReactNode } from "react";

export type User = {
  id: string;
  email: string;
  name: string;
  savedProperties: string[];
};

type AuthContextType = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  saveProperty: (propertyId: string) => void;
  removeProperty: (propertyId: string) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const saveProperty = (propertyId: string) => {
    if (!user) return;
    const updated = {
      ...user,
      savedProperties: [...new Set([...(user.savedProperties || []), propertyId])],
    };
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const removeProperty = (propertyId: string) => {
    if (!user) return;
    const updated = {
      ...user,
      savedProperties: user.savedProperties.filter((id) => id !== propertyId),
    };
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, saveProperty, removeProperty }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 🔑 HOOK PERSONALIZADO
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};
