import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Upload, ArrowRight, Camera } from 'lucide-react';
import api from '../services/axiosConfig';
import { AuthContext } from '../contexts/AuthContext';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter';
import { motion, AnimatePresence } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '', profileImage: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/auth/register', {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        profileImage: formData.profileImage
      });

      const { token } = response.data;

      // Fetch profile to complete login
      localStorage.setItem('token', token);
      const profileRes = await api.get('/users/profile');
      login(token, profileRes.data);

      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
      localStorage.removeItem('token'); // cleanup if profile fetch fails
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start building the future with our premium tools."
      isLogin={false}
    >
      <AnimatePresence>
        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="alert alert-danger p-2 text-center" style={{ fontSize: '0.85rem' }}>
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit}>

        {/* Avatar Upload */}
        <div className="d-flex justify-content-center mb-4">
          <div className="position-relative">
            <div className="rounded-circle overflow-hidden bg-light border border-2 border-white shadow-sm d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
              {formData.profileImage ? (
                <img src={formData.profileImage} alt="Profile preview" className="w-100 h-100 object-fit-cover" />
              ) : (
                <User size={32} className="text-muted" />
              )}
            </div>
            <label htmlFor="avatar-upload" className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-1 shadow cursor-pointer" style={{ cursor: 'pointer', background: 'linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-purple) 100%)' }}>
              <Camera size={14} />
            </label>
            <input type="file" id="avatar-upload" className="d-none" accept="image/*" onChange={handleImageUpload} />
          </div>
        </div>

        <div className="mb-3 position-relative">
          <User className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
          <input
            type="text"
            name="fullName"
            className="form-control form-control-custom ps-5"
            placeholder="John Doe"
            value={formData.fullName}
            onChange={handleChange}
            required
            style={{ height: '48px' }}
          />
        </div>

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
            style={{ height: '48px' }}
          />
        </div>

        <div className="mb-3">
          <div className="position-relative">
            <Lock className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
            <input
              type="password"
              name="password"
              className="form-control form-control-custom ps-5"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ height: '48px' }}
            />
          </div>
          <PasswordStrengthMeter password={formData.password} />
        </div>

        <div className="mb-4 position-relative">
          <Lock className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
          <input
            type="password"
            name="confirmPassword"
            className={`form-control form-control-custom ps-5 ${formData.confirmPassword && formData.password !== formData.confirmPassword ? 'border-danger' : ''}`}
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            style={{ height: '48px' }}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary-custom w-100 mb-4 d-flex align-items-center justify-content-center gap-2"
          disabled={loading}
          style={{ height: '48px' }}
        >
          {loading ? <span className="spinner-border spinner-border-sm" /> : <span>Create Account <ArrowRight size={18} /></span>}
        </button>
      </form>

      <div className="text-center">
        <p className="mb-0 text-muted small">
          Already have an account? <Link to="/login" className="text-decoration-none fw-bold ms-1" style={{ color: 'var(--accent-indigo)' }}>Log in</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
