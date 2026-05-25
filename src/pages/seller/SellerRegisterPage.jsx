import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';

const SellerRegisterPage = () => {
  const nav = useNavigate();
  const { auth } = useApp();
  const [form, setForm] = useState({ shopName:'', ownerName:'', email:'', password:'', gstNumber:'' });
  return <form className="auth" onSubmit={(e)=>{e.preventDefault(); const r=auth.registerSeller(form); if(!r.ok) return toast.error(r.message); toast.success('Seller account created'); nav('/seller/dashboard');}}><h2>Seller Register</h2>{Object.keys(form).map((k)=><input key={k} value={form[k]} onChange={(e)=>setForm({...form,[k]:e.target.value})} placeholder={k} />)}<button>Create Seller Account</button></form>;
};

export default SellerRegisterPage;
