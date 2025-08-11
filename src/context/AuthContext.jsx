/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useLoader } from "./LoaderContext";
import authService from "../api/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [authError, setAuthError] = useState(null);

  const { showLoader, hideLoader } = useLoader();

  console.log("User: ", user)

  const refreshUser = useCallback(async () => {
    setAuthError(null);
    try {
      showLoader();
      const data = await authService.getCurrentUser();
      if (data?.data) {
        setUser(data.data);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("fetch current user failed", err);
      setUser(null);
      setAuthError(err);
    } finally {
      hideLoader();
      setInitializing(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated: !!user,
        initializing,
        authError,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
