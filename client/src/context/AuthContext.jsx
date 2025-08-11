import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const LS_KEY = 'campusgigs_auth_v1';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(LS_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LS_KEY);
    }
  }, [user]);

  const isMuetEmail = (email) =>
    /^[^\s@]+@students\.muet\.edu\.pk$/.test(email.toLowerCase());

  const login = async (email, password) => {
    if (!isMuetEmail(email)) {
      return { ok: false, error: 'Only MUET student email addresses are allowed' };
    }
    setLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.toLowerCase(), password })
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || 'Invalid credentials' };
      setUser(data);
      return { ok: true };
    } catch (err) {
      console.error('Login failed:', err);
      return { ok: false, error: 'Network error. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    if (!isMuetEmail(payload.email)) {
      return { ok: false, error: 'Only MUET student email addresses are allowed' };
    }
    setLoading(true);
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, email: payload.email.toLowerCase() })
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || 'Signup failed' };
      setUser(data);
      return { ok: true };
    } catch (err) {
      console.error('Signup failed:', err);
      return { ok: false, error: 'Network error. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
