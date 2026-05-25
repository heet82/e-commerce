import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';

const RegisterPage = () => {
  const { auth } = useApp();
  const nav = useNavigate();
  const [form, setForm] = useState({ fullName:'', email:'', password:'', confirmPassword:'', phone:'' });

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    const res = auth.registerClient(form);
    if (!res.ok) return toast.error(res.message);
    toast.success('Account created');
    nav('/');
  };

  return <form className="auth" onSubmit={onSubmit}><h2>Client Sign Up</h2>{['fullName','email','password','confirmPassword','phone'].map((k)=><input key={k} type={k.includes('password')?'password':'text'} placeholder={k} value={form[k]} onChange={(e)=>setForm({...form,[k]:e.target.value})} />)}<button>Create Account</button><Link to="/login">Login</Link></form>;
};

export default RegisterPage;
