import React, { createContext, useState, useContext, useEffect } from 'react';
import { studentProfile, academicianProfile, adminProfile } from '../lib/mockData';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const MOCK_USERS = {
  STUDENT: { username: 'ogrenci', password: '123', profile: studentProfile, role: 'STUDENT' },
  ACADEMICIAN: { username: 'hoca', password: '123', profile: academicianProfile, role: 'ACADEMICIAN' },
  ADMIN: { username: 'admin', password: '123', profile: adminProfile, role: 'ADMIN' },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('obs_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [error, setError] = useState('');
  const [mfaRequired, setMfaRequired] = useState(false);
  const [pendingUser, setPendingUser] = useState(null);

  useEffect(() => {
    if (user) localStorage.setItem('obs_user', JSON.stringify(user));
    else localStorage.removeItem('obs_user');
  }, [user]);

  const login = (username, password, selectedRole) => {
    setError('');
    const validUser = MOCK_USERS[selectedRole];
    if (!validUser) { setError('Geçersiz rol seçimi.'); return 'error'; }
    if (username === validUser.username && password === validUser.password) {
      setPendingUser({ ...validUser.profile, role: selectedRole });
      setMfaRequired(true);
      return 'mfa';
    }
    setError('Hatalı kullanıcı adı veya şifre!');
    return 'error';
  };

  const verifyMfa = (code) => {
    if (code === '123456' || code.length === 6) {
      setUser(pendingUser);
      setMfaRequired(false);
      setPendingUser(null);
      return true;
    }
    setError('Geçersiz doğrulama kodu.');
    return false;
  };

  const cancelMfa = () => {
    setMfaRequired(false);
    setPendingUser(null);
    setError('');
  };

  const logout = () => {
    setUser(null);
    setMfaRequired(false);
    setPendingUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, error, setError, mfaRequired, verifyMfa, cancelMfa }}>
      {children}
    </AuthContext.Provider>
  );
};
