import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    university: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await signup(form);
    setLoading(false);

    if (!res.ok) {
      setError(res.error || 'Signup failed');
      setForm((f) => ({ ...f, password: '' })); 
      return;
    }
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold">Create your account</h1>
      <form className="mt-6 space-y-4" onSubmit={submit}>
        {error && (
          <div role="alert" className="p-2 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}
        <div>
          <label className="label">Name</label>
          <input
            type="text"
            className="input"
            autoComplete="username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="label">University</label>
          <input
            type="text"
            className="input"
            value={form.university}
            onChange={(e) => setForm({ ...form, university: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            autoComplete="new-password"
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={loading}
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="text-sm mt-4">
        Already have an account?{' '}
        <Link className="text-indigo underline" to="/login">
          Log in
        </Link>
      </p>
    </div>
  );
}
