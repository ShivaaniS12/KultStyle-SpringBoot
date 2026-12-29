import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Register() {
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const form = e.target;
    api('/register', 'POST', Object.fromEntries(new FormData(form)))
      .then(() => navigate('/login'))
      .catch(() => form.reset()); // same as before: the form comes back empty
  };

  return (
    <section className="auth-section">
      <div className="auth-box">
        <h2>Create Account</h2>
        <p>Join KultStyle and start shopping your favourite fashion.</p>
        <form onSubmit={submit}>
          <input type="text" name="fullName" placeholder="Full Name" required />{' '}
          <input type="email" name="email" placeholder="Email Address" required />{' '}
          <input type="text" name="phone" placeholder="Phone Number" required />{' '}
          <input type="password" name="password" placeholder="Password" required />{' '}
          <select name="gender" required>
            <option value="">Select Gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>{' '}
          <textarea name="address" placeholder="Address" required />{' '}
          <button type="submit">Register</button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </section>
  );
}
