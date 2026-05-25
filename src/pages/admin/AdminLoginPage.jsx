import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';

const AdminLoginPage = () => {
  const { auth } = useApp();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return <form className="auth" onSubmit={(e)=>{e.preventDefault(); const r=auth.loginAdmin(email,password); if(!r.ok) return toast.error(r.message); toast.success('Admin logged in'); nav('/admin/dashboard');}}><h2>Admin Login</h2><input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" /><input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" /><button>Login</button></form>;
};

export default AdminLoginPage;
