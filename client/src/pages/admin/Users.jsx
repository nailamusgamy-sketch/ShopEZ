import { useData } from '@/api';

export default function Users() {
  const [users] = useData('/admin/users');
  return (<><h1>Users</h1>{users?.map(u => <p key={u._id}>{u.username}, {u.email} ({u.usertype})</p>)}</>);
}
