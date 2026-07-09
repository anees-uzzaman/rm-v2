import { useState } from 'react';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('student');
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock user object
    onLogin({
      username: username || 'GuestUser',
      id: role === 'student' ? 'STU-10293' : 'FAC-9921',
      department: 'CSE',
      occupation: role.charAt(0).toUpperCase() + role.slice(1)
    });
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>{isLogin ? 'Log In' : 'Sign Up'}</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
          
          <label>Username:</label>
          <input type="text" required onChange={(e) => setUsername(e.target.value)} />
          
          <label>Password:</label>
          <input type="password" required />
          
          <button type="submit" className="primary-btn">
            {isLogin ? 'Enter System' : 'Register'}
          </button>
        </form>
        <p onClick={() => setIsLogin(!isLogin)} className="toggle-auth">
          {isLogin ? "Need an account? Sign up" : "Have an account? Log in"}
        </p>
      </div>
    </div>
  );
}