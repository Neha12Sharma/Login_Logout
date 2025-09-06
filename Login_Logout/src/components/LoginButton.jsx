import React from "react";
import { useUser } from "../context/UserContext";

const LoginButton = () => {
  const { user, login, logout } = useUser();

  const handleLogin = () => {
    login({ email: "abcd@gmail.com", password: "12345", name: "abcd" });
  };

  return (
    <div className="flex justify-center mt-4">
      {user ? (
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow"
        >
          Logout
        </button>
      ) : (
        <button
          onClick={handleLogin}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow"
        >
          Login
        </button>
      )}
    </div>
  );
};

export default LoginButton;
