import { createContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

/**
 * Integration-ready authentication context.
 * No login endpoint or credentials are defined in the current Swagger API,
 * so `isAuthConfigured` remains false until an authentication flow is specified.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Flip to true once a real backend auth mechanism is integrated.
  const isAuthConfigured = false;
  const isAuthenticated = Boolean(user);

  const setSession = (sessionUser) => {
    setUser(sessionUser ?? null);
  };

  const clearSession = () => {
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isAuthConfigured,
      isLoading,
      setIsLoading,
      setSession,
      clearSession,
    }),
    [user, isAuthenticated, isAuthConfigured, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
