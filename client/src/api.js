import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

export const api = axios.create({ baseURL: 'http://localhost:8000/api' });
api.interceptors.request.use(c => {
  const token = localStorage.getItem('token');
  if (token) c.headers.Authorization = `Bearer ${token}`;
  return c;
});
export const say = e => alert(e.response?.data?.message || 'Cannot reach the server');

api.interceptors.response.use(r => r, e => {
  if (e.response?.status === 401 && localStorage.getItem('token')) { localStorage.clear(); location.assign('/login'); }
  return Promise.reject(e);
});

export const rupiah = n => '₹' + Math.round(n).toLocaleString('en-IN');
export const finalPrice = p => Math.round(p.price * (1 - p.discount / 100));
export const isActive = o => ['order placed', 'in transit'].includes(o.orderStatus);

export function useData(url) {
  const [data, setData] = useState(null);
  const load = useCallback(() => { api.get(url).then(r => setData(r.data)).catch(say); }, [url]);
  useEffect(() => { setData(null); load(); }, [load]);
  return [data, load];
}

// Beri tahu navbar setiap ada perubahan data (tambah, hapus, checkout)
api.interceptors.response.use(r => {
  if (r.config.method !== 'get') window.dispatchEvent(new Event('cart-changed'));
  return r;
});
