import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import Section from './Section.jsx';



export default function ProfilePage() {
  const { user, logout } = useAuth();
  return (
      <Section title="اطلاعات کاربری">
         <div className="space-y-2 text-sm">
         <p>
    <span className="text-mist">نام و نام خانوادگی: </span>
          {user.fullName}
        </p>
          <p>
          <span className="text-mist">نام کاربری: </span>
          {user.username}
        </p>
     </div>
      <button onClick={logout} className="mt-5 bg-rose/20 text-rose font-bold rounded-xl px-5 py-2 text-sm">
        خروج از حساب
      </button>
    </Section>
  );
}
