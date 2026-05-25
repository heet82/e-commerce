import { useState } from 'react';
import toast from 'react-hot-toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);

  return <section className="auth"><h2>Forgot Password</h2>{step===1?<><input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><button onClick={()=>{setStep(2); toast.success('OTP sent: 123456 (simulated)');}}>Send OTP</button></>:<><input placeholder="Enter OTP" value={otp} onChange={(e)=>setOtp(e.target.value)} /><button onClick={()=>toast.success(otp==='123456'?'OTP verified':'Invalid OTP')}>Verify</button></>}</section>;
};

export default ForgotPasswordPage;
