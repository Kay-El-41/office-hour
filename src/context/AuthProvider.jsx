import { useState, useEffect } from "react";
import { AuthContext } from "./authContext";
import { auth } from "../firebase";

// This auth provider will provide the authentication status,
// whether the user is login or not.
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  // Run the useEffect once.
  useEffect(() => {
    // We want to check the authentication status
    // onAuthStateChanged => state change => logined, log out
    auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
    });
  }, []);

  return (
    <AuthContext.Provider value={currentUser}>{children}</AuthContext.Provider>
  );
}
