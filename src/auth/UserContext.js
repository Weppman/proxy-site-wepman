// src/auth/UserContext.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useUser } from '@clerk/clerk-react';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const { user, isSignedIn, isLoaded } = useUser();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      setLoggedIn(isSignedIn);
    }
  }, [isSignedIn, isLoaded]);

  return (
    <UserContext.Provider value={{ user, loggedIn, isLoaded }}>
      {children}
    </UserContext.Provider>
  );
};

// Hook to access user context
export const useUserContext = () => useContext(UserContext);
