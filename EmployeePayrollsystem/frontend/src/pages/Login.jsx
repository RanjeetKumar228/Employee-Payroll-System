import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Check } from 'lucide-react';
import api from '../services/axiosConfig';
import { AuthContext } from '../contexts/AuthContext';
import AuthLayout from '../components/auth/AuthLayout';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await api.post('/auth/login', formData);
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      const profileRes = await api.get('/users/profile');
      login(token, profileRes.data);
      
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials');
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Sign in to continue to your workspace."
      isLogin={true}
    >
      {error && <div className="alert alert-danger p-2 text-center" style={{ fontSize: '0.85rem' }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3 position-relative">
          <Mail className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
          <input 
            type="email" 
            name="email" 
            className="form-control form-control-custom ps-5" 
            placeholder="name@company.com" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="mb-3 position-relative">
          <Lock className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
          <input 
            type="password" 
            name="password" 
            className="form-control form-control-custom ps-5" 
            placeholder="••••••••" 
            value={formData.password} 
            onChange={handleChange} 
            required 
          />
        </div>
        
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="form-check">
            <input className="form-check-input shadow-none" type="checkbox" id="remember" style={{ borderColor: 'var(--accent-indigo)' }} />
            <label className="form-check-label text-muted small" htmlFor="remember">Remember me</label>
          </div>
          <a href="#" className="text-decoration-none fw-medium small" style={{ color: 'var(--accent-indigo)' }}>Forgot Password?</a>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary-custom w-100 mb-4 py-2 d-flex align-items-center justify-content-center gap-2" 
          disabled={loading}
        >
          {loading ? <span className="spinner-border spinner-border-sm" /> : <span>Sign In <Check size={18} /></span>}
        </button>
      </form>

      <div className="text-center mt-4">
        <p className="mb-0 text-muted small">
          Don't have an account? <Link to="/register" className="text-decoration-none fw-bold ms-1" style={{ color: 'var(--accent-indigo)' }}>Create an account</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
