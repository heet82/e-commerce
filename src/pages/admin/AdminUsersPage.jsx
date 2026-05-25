import { useApp } from '../../context/AppContext';
import AdminShell from '../../components/admin/AdminShell';

const AdminUsersPage = () => {
  const { admin } = useApp();
  const users = admin.getUsers();
  return (
    <AdminShell title="Manage Users" subtitle="View registered users and their contact information.">
      {users.length===0?<p>No users yet.</p>:<div className="admin-list">{users.map((u)=><div key={u.id} className="card admin-row-card"><strong>{u.fullName}</strong><p>{u.email}</p><p>{u.phone}</p></div>)}</div>}
    </AdminShell>
  );
};

export default AdminUsersPage;
