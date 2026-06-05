import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { Shield, CheckCircle, Plus, X, Edit3, Type, AlignLeft } from 'lucide-react';

const Roles = () => {
  const initialRoles = [
    { id: 1, name: 'Super Admin', description: 'Full access to all system features and settings.', users: 2, permissions: ['Read', 'Create', 'Update', 'Delete'] },
    { id: 2, name: 'Admin', description: 'Access to manage users, roles, and view analytics.', users: 15, permissions: ['Read', 'Create', 'Update', 'Delete'] },
    { id: 3, name: 'Moderator', description: 'Can view and moderate content, but cannot change settings.', users: 45, permissions: ['Read', 'Create', 'Update'] },
    { id: 4, name: 'User', description: 'Standard user access to the application.', users: 1245, permissions: ['Read', 'Create', 'Update'] },
  ];

  const [roles, setRoles] = useState(initialRoles);
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', permissions: [] });

  const availablePermissions = ['Read', 'Create', 'Update', 'Delete'];

  const handleOpenModal = (role = null) => {
    if (role) {
      setEditingRole(role);
      setFormData({ name: role.name, description: role.description, permissions: [...role.permissions] });
    } else {
      setEditingRole(null);
      setFormData({ name: '', description: '', permissions: ['Read'] });
    }
    setShowModal(true);
  };

  const handleTogglePermission = (perm) => {
    if (formData.permissions.includes(perm)) {
      setFormData({ ...formData, permissions: formData.permissions.filter(p => p !== perm) });
    } else {
      setFormData({ ...formData, permissions: [...formData.permissions, perm] });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingRole) {
      setRoles(roles.map(r => r.id === editingRole.id ? { ...r, ...formData } : r));
    } else {
      setRoles([{ id: Date.now(), ...formData, users: 0 }, ...roles]);
    }
    setShowModal(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-4 d-flex justify-content-between align-items-end">
        <div>
          <h3 className="fw-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Role Management</h3>
          <p className="text-muted mb-0">Define and manage user roles and permissions.</p>
        </div>
        <button className="btn btn-primary-custom d-flex align-items-center gap-2" onClick={() => handleOpenModal()}>
          <Plus size={18} /> Create Role
        </button>
      </div>

      {showModal && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center z-3 p-3" style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="glass-card p-4 w-100" 
            style={{ maxWidth: '500px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--glass-border)' }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">{editingRole ? 'Edit Role' : 'Create New Role'}</h5>
              <button className="btn btn-sm btn-light rounded-circle p-2 d-flex" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label text-muted small">Role Name</label>
                <div className="position-relative">
                  <Type className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
                  <input type="text" className="form-control form-control-custom ps-5" placeholder="e.g. Editor" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required style={{ height: '45px' }} />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label text-muted small">Description</label>
                <div className="position-relative">
                  <AlignLeft className="position-absolute top-0 mt-3 ms-3 text-muted" size={18} />
                  <textarea className="form-control form-control-custom ps-5 pt-3" placeholder="Describe the role's purpose..." rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required></textarea>
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label text-muted small mb-2">Permissions</label>
                <div className="d-flex flex-wrap gap-2">
                  {availablePermissions.map(perm => (
                    <button 
                      key={perm}
                      type="button"
                      className={`btn btn-sm rounded-pill border ${formData.permissions.includes(perm) ? 'btn-primary-custom border-primary' : 'btn-light text-muted'}`}
                      onClick={() => handleTogglePermission(perm)}
                    >
                      {perm}
                    </button>
                  ))}
                </div>
              </div>

              <div className="d-flex gap-3 mt-4">
                <button type="button" className="btn btn-light flex-grow-1 py-2" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary-custom flex-grow-1 py-2">
                  {editingRole ? 'Save Changes' : 'Create Role'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="row g-4">
        {roles.map((role, idx) => (
          <div className="col-12 col-md-6" key={idx}>
            <GlassCard className="h-100">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="d-flex gap-3 align-items-center">
                  <div className="bg-primary-subtle text-primary p-2 rounded">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-0">{role.name}</h5>
                    <small className="text-muted">{role.users} assigned users</small>
                  </div>
                </div>
                <button className="btn btn-sm btn-light border d-flex align-items-center gap-2" onClick={() => handleOpenModal(role)}>
                  <Edit3 size={14} /> Edit
                </button>
              </div>
              <p className="text-muted mb-4">{role.description}</p>
              
              <div className="d-flex flex-wrap gap-2">
                {role.permissions?.map(perm => (
                  <span key={perm} className="badge bg-light text-dark border d-flex gap-1 align-items-center">
                    <CheckCircle size={12} className="text-success" /> {perm}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Roles;
