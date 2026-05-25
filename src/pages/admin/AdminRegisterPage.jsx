import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';

const AdminRegisterPage = () => {
  const nav = useNavigate();
  const { auth } = useApp();
  const [form, setForm] = useState({ fullName:'', email:'', password:'' });
  return <form className="auth" onSubmit={(e)=>{e.preventDefault(); const r=auth.registerAdmin(form); if(!r.ok) return toast.error(r.message); toast.success('Admin created'); nav('/admin/dashboard');}}><h2>Admin Register</h2>{Object.keys(form).map((k)=><input key={k} type={k==='password'?'password':'text'} value={form[k]} onChange={(e)=>setForm({...form,[k]:e.target.value})} placeholder={k} />)}<button>Create Admin Account</button></form>;
};

export default AdminRegisterPage;
