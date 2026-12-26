import { useState } from 'react';
import { api, say } from '@/api';

export default function Login({ login }) {
  const [isNew, setNew] = useState(false);
  const submit = e => {
    e.preventDefault();
    api.post(isNew ? '/register' : '/login', Object.fromEntries(new FormData(e.target))).then(r => login(r.data)).catch(say);
  };
  return (<form onSubmit={submit}>
    <h1>{isNew ? 'Register' : 'Log in'}</h1>
    {isNew && <><input name="username" placeholder="Username" required />
      <select name="usertype" required defaultValue=""><option value="" disabled>User type</option><option value="admin">Admin</option><option value="customer">Customer</option></select></>}
    <input name="email" type="email" placeholder="Email" required />
    <input name="password" type="password" placeholder="Password" minLength="6" required />
    <button>{isNew ? 'Register' : 'Log in'}</button>
    <button type="button" className="plain" onClick={() => setNew(!isNew)}>{isNew ? 'I already have an account' : 'Create an account'}</button>
  </form>);
}
