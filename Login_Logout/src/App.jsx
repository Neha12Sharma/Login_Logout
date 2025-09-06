import React, { useState } from "react";
import { UserProvider } from "./context/UserContext";
import LoginButton from "./components/LoginButton";
import UserProfile from "./components/UserProfile";

const App = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setAuthenticated] = useState(false);

  const login = (userData) => {
    setUser(userData);
    setAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setAuthenticated(false);
  };

  return (
    <UserProvider value={{ login, logout, isAuthenticated, user }}>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
        <LoginButton />
        <UserProfile />
      </div>
    </UserProvider>
  );
};

export default App;
