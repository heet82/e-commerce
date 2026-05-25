import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';

const LoginPage = () => {
  const { auth } = useApp();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const res = auth.loginClient(email, password);
    if (!res.ok) return toast.error(res.message);
    toast.success('Login successful');
    nav('/');
  };

  return <form className="auth" onSubmit={onSubmit}><h2>Client Login</h2><input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><button>Login</button><Link to="/register">Sign Up</Link><Link to="/forgot-password">Forgot Password</Link></form>;
};
export default LoginPage;
