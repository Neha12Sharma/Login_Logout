import React from "react";
import { useUser } from "../context/UserContext";

const UserProfile = () => {
  const { user } = useUser();

  if (!user) return null;

  return (
    <div className="max-w-md mx-auto p-6 mt-6 rounded-xl shadow-md bg-white dark:bg-gray-800">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">User Profile</h2>
      <div className="space-y-2 text-gray-700 dark:text-gray-300">
        <p><span className="font-semibold">Name:</span> {user.name}</p>
        <p><span className="font-semibold">Email:</span> {user.email}</p>
        <p><span className="font-semibold">Password:</span> {user.password}</p>
      </div>
    </div>
  );
};

export default UserProfile;
