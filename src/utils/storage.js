export const LS = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
};

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const fmt = (n) => Number(n || 0).toLocaleString('en-US');
export const todayISO = () => new Date().toISOString().slice(0, 10);
