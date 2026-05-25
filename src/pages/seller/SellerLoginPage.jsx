import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';

const SellerLoginPage = () => {
  const { auth } = useApp();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return <form className="auth" onSubmit={(e)=>{e.preventDefault(); const r=auth.loginSeller(email,password); if(!r.ok) return toast.error(r.message); toast.success('Seller logged in'); nav('/seller/dashboard');}}><h2>Seller Login</h2><input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" /><input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" /><button>Login</button><Link to="/seller/register">Register</Link></form>;
};

export default SellerLoginPage;
