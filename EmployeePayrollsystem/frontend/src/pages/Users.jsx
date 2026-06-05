import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../components/ui/DataTable';
import api from '../services/axiosConfig';

import { X, Plus, User as UserIcon, Mail, Shield } from 'lucide-react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ fullName: '', email: '', password: '', role: 'USER' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/users?size=10'); // pageable request
        setUsers(res.data.content || []);
      } catch (err) {
        console.error("Failed to load users", err);
      }
    };
    fetchUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const mockNewUser = {
        id: Date.now(),
        ...newUser,
        status: 'ACTIVE',
        profileImage: null
      };
      setUsers([mockNewUser, ...users]);
      setShowAddModal(false);
      setNewUser({ fullName: '', email: '', password: '', role: 'USER' });
    } catch (err) {
      console.error("Failed to add user", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExport = async () => {
    try {
      const res = await api.get('/users?size=1000');
      const allUsers = res.data.content || users;

      if (!allUsers || allUsers.length === 0) {
        alert("No user data to export.");
        return;
      }

      const headers = ["ID", "Full Name", "Email", "Role", "Status"];
      const keys = ["id", "fullName", "email", "role", "status"];

      const csvContent = [
        headers.join(","),
        ...allUsers.map(user => 
          keys.map(key => {
            const value = user[key] !== undefined && user[key] !== null ? user[key] : "";
            return `"${String(value).replace(/"/g, '""')}"`;
          }).join(",")
        )
      ].join("\n");

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `users_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Failed to export users", err);
      if (users && users.length > 0) {
        const headers = ["ID", "Full Name", "Email", "Role", "Status"];
        const keys = ["id", "fullName", "email", "role", "status"];
        
        const csvContent = [
          headers.join(","),
          ...users.map(user => 
            keys.map(key => {
              const value = user[key] !== undefined && user[key] !== null ? user[key] : "";
              return `"${String(value).replace(/"/g, '""')}"`;
            }).join(",")
          )
        ].join("\n");
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `users_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        alert("Failed to export users. No data available.");
      }
    }
  };

  const columns = [
    {
      header: 'User', accessor: 'fullName', render: (row) => (
        <div className="d-flex align-items-center gap-3">
          <div className="rounded-circle overflow-hidden bg-primary d-flex align-items-center justify-content-center text-white fw-bold" style={{ width: '36px', height: '36px' }}>
            {row.profileImage ? <img src={row.profileImage} alt={row.fullName} className="w-100 h-100 object-fit-cover" /> : row.fullName.charAt(0)}
          </div>
          <div>
            <p className="mb-0 fw-medium">{row.fullName}</p>
            <small className="text-muted">{row.email}</small>
          </div>
        </div>
      )
    },
    {
      header: 'Role', accessor: 'role', render: (row) => (
        <span className="badge bg-light text-dark border px-2 py-1">{row.role}</span>
      )
    },
    {
      header: 'Status', accessor: 'status', render: (row) => {
        const isActive = row.status === 'ACTIVE';
        return (
          <span className={`badge ${isActive ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'} px-2 py-1`}>
            {row.status || 'ACTIVE'}
          </span>
        );
      }
    },
    {
      header: 'Actions', accessor: 'id', render: (row) => (
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-light border">Edit</button>
          <button className="btn btn-sm btn-outline-danger">Block</button>
        </div>
      )
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >

      <div className="mb-4 d-flex justify-content-between align-items-end">
        <div>
          <h3 className="fw-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>User Management</h3>
          <p className="text-muted mb-0">Manage system users, roles, and access.</p>
        </div>
        <button className="btn btn-primary-custom d-flex align-items-center gap-2" onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> Add New User
        </button>
      </div>

      {showAddModal && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center z-3 p-3" style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="glass-card p-4 w-100" 
            style={{ maxWidth: '500px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--glass-border)' }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Add New User</h5>
              <button className="btn btn-sm btn-light rounded-circle p-2 d-flex" onClick={() => setShowAddModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddUser}>
              <div className="mb-3">
                <label className="form-label text-muted small">Full Name</label>
                <div className="position-relative">
                  <UserIcon className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
                  <input type="text" className="form-control form-control-custom ps-5" placeholder="John Doe" value={newUser.fullName} onChange={(e) => setNewUser({...newUser, fullName: e.target.value})} required style={{ height: '45px' }} />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label text-muted small">Email Address</label>
                <div className="position-relative">
                  <Mail className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
                  <input type="email" className="form-control form-control-custom ps-5" placeholder="john@example.com" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} required style={{ height: '45px' }} />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label text-muted small">Role</label>
                <div className="position-relative">
                  <Shield className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={18} />
                  <select className="form-select form-control-custom ps-5" value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value})} style={{ height: '45px', backgroundColor: 'transparent' }}>
                    <option value="USER">User</option>
                    <option value="MODERATOR">Moderator</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
              </div>

              <div className="d-flex gap-3">
                <button type="button" className="btn btn-light flex-grow-1 py-2" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary-custom flex-grow-1 py-2" disabled={isSubmitting}>
                  {isSubmitting ? 'Adding...' : 'Create User'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <DataTable
        title="All Users"
        columns={columns}
        data={users}
        onSearch={(query) => console.log('Searching for:', query)}
        onExport={handleExport}
      />
    </motion.div>
  );
};

export default Users;
