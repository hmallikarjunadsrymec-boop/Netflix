import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("AuthContext: Initializing...");
    try {
      const savedUser = localStorage.getItem('netflix_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        console.log("AuthContext: User found in storage");
      }
    } catch (e) {
      console.error("AuthContext: Failed to load user from storage", e);
    } finally {
      setLoading(false);
      console.log("AuthContext: Loading finished");
    }
  }, []);

  const login = (email, password) => {
    // Industrial standard mock authentication
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // In a real app, this would be an API call
        const users = JSON.parse(localStorage.getItem('netflix_mock_db') || '[]');
        const existingUser = users.find(u => u.email === email && u.password === password);

        if (existingUser) {
          const userData = { email: existingUser.email, name: existingUser.name || 'User' };
          setUser(userData);
          localStorage.setItem('netflix_user', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error("Invalid email or password. Please try again or create a new account."));
        }
      }, 1000);
    });
  };

  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('netflix_mock_db') || '[]');
        if (users.find(u => u.email === email)) {
          reject(new Error("Email already registered."));
          return;
        }

        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('netflix_mock_db', JSON.stringify(users));

        const userData = { email, name };
        setUser(userData);
        localStorage.setItem('netflix_user', JSON.stringify(userData));
        resolve(userData);
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('netflix_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
