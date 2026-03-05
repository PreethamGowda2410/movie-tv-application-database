import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const userDetails = { username, password };

    try {
      const response = await fetch('https://apis.ccbp.in/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userDetails),
      });

      const data = await response.json();

      if (response.ok) {
        const { jwt_token } = data;
        localStorage.setItem('jwt_token', jwt_token);
        navigate('/');
      } else {
        setErrorMsg(data.error_msg || 'Invalid username or password');
      }
    } catch (error) {
      console.error(error);

      // If network fails (like net::ERR_FAILED), fall back to local demo login
      if (username === 'rahul' && password === 'rahul@2021') {
        const fakeToken = 'demo_local_jwt_token';
        localStorage.setItem('jwt_token', fakeToken);
        navigate('/');
      } else {
        setErrorMsg(
          'Unable to reach login server. Please check your internet connection or try again later.'
        );
      }
    }
  };

  return (
    <div className="app-gradient flex min-h-screen items-center justify-center px-4 py-8">
      <div className="glass-card w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Welcome back
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-50">
            Movie / TV Database
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Sign in to explore trending movies, TV shows, and detailed info.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Username */}
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-300">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full rounded-xl border border-slate-600 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-300">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-600 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Error Message */}
          {errorMsg && (
            <p className="rounded-md border border-red-500/60 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {errorMsg}
            </p>
          )}

          {/* Button */}
          <button type="submit" className="primary-btn w-full">
            Login
          </button>

          {/* Hint */}
          <p className="mt-3 text-center text-[11px] text-slate-400">
            Demo credentials:
            <br />
            <span className="font-semibold text-slate-200">rahul</span> /{' '}
            <span className="font-semibold text-slate-200">rahul@2021</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;