import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1 = Email, 2 = Enter OTP
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const navigate = useNavigate();
  const { setUser } = useAuth();

  // STEP 1: Request the OTP
  const requestOtp = async (roleType) => {
    if (!email || !password) return alert("Fill all fields");
    
    setLoading(true);
    setSelectedRole(roleType);
    
    try {
      const res = await fetch('http://localhost:3000/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) setStep(2); // Go to OTP screen
      else alert("Error sending code.");
    } catch (err) {
      alert("Server error.");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP and Login
  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('http://localhost:3000/api/login-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, role: selectedRole })
      });
      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        navigate(selectedRole === 'client' ? '/UserDashboard' : '/ProviderDashboard');
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Error verifying code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl p-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-green-700">
          {step === 1 ? "Sign In" : "Verify Gmail"}
        </h2>

        {step === 1 ? (
          <div className="space-y-4">
            <input type="email" placeholder="Email" className="w-full p-3 border rounded" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" className="w-full p-3 border rounded" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div className="flex flex-col gap-2">
              <button onClick={() => requestOtp('client')} disabled={loading} className="w-full bg-green-600 text-white p-3 rounded">
                {loading ? "Sending..." : "Login as Client"}
              </button>
              <button onClick={() => requestOtp('provider')} disabled={loading} className="w-full bg-blue-700 text-white p-3 rounded">
                {loading ? "Sending..." : "Login as Provider"}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <p className="text-sm text-gray-500 text-center">Enter the 6-digit code sent to {email}</p>
            <input type="text" maxLength="6" placeholder="000000" className="text-center text-3xl tracking-widest w-full p-3 border rounded" value={otp} onChange={(e) => setOtp(e.target.value)} />
            <button type="submit" className="w-full bg-green-600 text-white p-3 rounded font-bold">
              {loading ? "Verifying..." : "Confirm & Login"}
            </button>
            <button type="button" onClick={() => setStep(1)} className="w-full text-gray-400 text-sm">Back to Email</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;