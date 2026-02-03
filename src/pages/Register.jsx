import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/auth';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    try {
      register({ name, email, password });
      navigate('/account');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page auth-page">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        {error && <div className="error">{error}</div>}
        <label>
          Name
          <input value={name} className='form-control' onChange={e => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input value={email} className='form-control' onChange={e => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" className='form-control' value={password} onChange={e => setPassword(e.target.value)} required />
        </label>
        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
