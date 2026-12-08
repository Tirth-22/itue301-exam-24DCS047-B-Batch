import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

function LoginPage() {
  const { token, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (token) {
    return <Navigate to="/book" replace />;
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegistering) {
        await apiRequest('/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            password: form.password,
            phone: form.phone
          })
        });
      }
      const result = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: form.email, password: form.password })
      });
      login(result.data);
      navigate(location.state?.from?.pathname || '/book', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-layout">
      <div className="auth-intro">
        <p className="eyebrow">Better care, simpler booking</p>
        <h1>Your health deserves a time slot that works.</h1>
        <p>Book trusted specialists, manage visits, and keep your care on track.</p>
        <div className="intro-stat"><strong>08</strong><span>daily appointment slots</span></div>
      </div>
      <div className="panel auth-panel">
        <p className="eyebrow">{isRegistering ? 'Create your account' : 'Welcome back'}</p>
        <h2>{isRegistering ? 'Join MediSlot' : 'Sign in to MediSlot'}</h2>
        <form className="form-stack" onSubmit={submit}>
          {isRegistering && (
            <>
              <label>Full name<input name="name" value={form.name} onChange={updateField} autoComplete="name" required /></label>
              <label>Phone<input name="phone" value={form.phone} onChange={updateField} inputMode="numeric" pattern="[0-9]{10}" required /></label>
            </>
          )}
          <label>Email address<input name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" required /></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={updateField} autoComplete={isRegistering ? 'new-password' : 'current-password'} minLength={8} required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? 'Please wait…' : isRegistering ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p className="switch-auth">
          {isRegistering ? 'Already a patient?' : 'New to MediSlot?'}{' '}
          <button className="text-button" type="button" onClick={() => { setError(''); setIsRegistering((current) => !current); }}>
            {isRegistering ? 'Sign in' : 'Create an account'}
          </button>
        </p>
        <Link className="quiet-link" to="/my-appointments">Already signed in? View appointments</Link>
      </div>
    </section>
  );
}

export default LoginPage;
