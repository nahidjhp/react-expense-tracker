import React, { createContext, useContext, useState } from 'react';
import { LS } from '../utils/storage.js';
import { emptyData } from '../data/defaults.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => LS.get('ett_session', null));

  const signup = (fullName, username, password) => {
    const users = LS.get('ett_users', {});
    if (users[username]) {
      return { ok: false, msg: 'این نام کاربری قبلاً ثبت شده است.' };
    }
    users[username] = { fullName, username, password };
    LS.set('ett_users', users);
    LS.set(`ett_data_${username}`, emptyData());
    const session = { fullName, username };
    LS.set('ett_session', session);
    setUser(session);
    return { ok: true };
  };

  const login = (username, password) => {
    const users = LS.get('ett_users', {});
    const u = users[username];
    if (!u || u.password !== password) {
      return { ok: false, msg: 'نام کاربری یا رمز عبور اشتباه است.' };
    }
    const session = { fullName: u.fullName, username: u.username };
    LS.set('ett_session', session);
    setUser(session);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem('ett_session');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
