import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

    export default function AuthScreen() {
  const [mode, setMode] = useState('login');
  const { login, signup } = useAuth();
    const [form, setForm] = useState({ fullName: '', username: '', password: '' });
  const [error, setError] = useState('');

   const submit = (e) => {
    e.preventDefault();
    setError('');
    const res =
        mode === 'login'
        ? login(form.username.trim(), form.password)
        : signup(form.fullName.trim(), form.username.trim(), form.password);
    if (!res.ok) setError(res.msg);
  };

  return (
      <div className="min-h-screen flex items-center justify-center px-4">
   <div className="w-full max-w-sm fade-in">
        <div className="text-center mb-8">
           <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold text-ink text-2xl font-extrabold mb-3">
            م
            </div>
          <h1 className="text-2xl font-extrabold">مدیریت هزینه ها</h1>
            <p className="text-mist text-sm mt-1">دستیار شخصی مدیریت هزینه و درآمد</p>
        </div>

     <div className="bg-panel rounded-2xl p-6 card-glow">
          <div className="flex mb-6 bg-panel2 rounded-xl p-1">
              <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
                mode === 'login' ? 'bg-gold text-ink' : 'text-mist'
              }`}
              >
              ورود
            </button>
              <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
                mode === 'signup' ? 'bg-gold text-ink' : 'text-mist'
              }`}
            >
              ثبت‌نام
              </button>
          </div>

      <form onSubmit={submit} className="space-y-3">
       {mode === 'signup' && (
                <input
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="نام و نام خانوادگی"
                className="w-full bg-panel2 rounded-xl px-4 py-3 text-sm placeholder:text-mist"
              />
            )}
               <input
              required
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="نام کاربری"
              className="w-full bg-panel2 rounded-xl px-4 py-3 text-sm placeholder:text-mist"
            />
       <input
              required
              type="password"
                value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="رمز عبور"
              className="w-full bg-panel2 rounded-xl px-4 py-3 text-sm placeholder:text-mist"
              />
            {error && <p className="text-rose text-xs">{error}</p>}
            <button
                 type="submit"
              className="w-full bg-gold text-ink font-bold rounded-xl py-3 text-sm mt-2 hover:brightness-110 transition"
            >
                {mode === 'login' ? 'ورود به حساب' : 'ایجاد حساب'}
            </button>
            </form>
        </div>
          <p className="text-center text-mist text-xs mt-4">
          اطلاعات شما فقط در همین مرورگر (LocalStorage) ذخیره می‌شود.
        </p>
      </div>
    </div>
  );
}
