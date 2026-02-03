import { useState, useEffect } from 'react';
import { getCurrentUser, updateProfile } from '../services/auth';

export default function Account() {
  const [user, setUser] = useState(getCurrentUser() || {});
  const [name, setName] = useState(user.name || '');
  const [password, setPassword] = useState(user.password || '');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setName(user.name || '');
    setPassword(user.password || '');
  }, [user]);

  function handleSubmit(e) {
    e.preventDefault();
    const updated = { ...user, name, password };
    try {
      updateProfile(updated);
      setUser(updated);
      setMessage('Saved');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="page account-page">
      <h2>Account</h2>
      <form onSubmit={handleSubmit} className="account-form">
        {message && <div className="message">{message}</div>}
        <label>
          Email
          <input value={user.email || ''} className='form-control' disabled />
        </label>
        <label>
          Name
          <input value={name} className='form-control' onChange={e => setName(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} className='form-control' onChange={e => setPassword(e.target.value)} />
        </label>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
