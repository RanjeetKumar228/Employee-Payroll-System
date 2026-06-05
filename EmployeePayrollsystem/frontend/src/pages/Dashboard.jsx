import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import SuperAdminDashboard from './dashboards/SuperAdminDashboard';
import AdminDashboard from './dashboards/AdminDashboard';
import ModeratorDashboard from './dashboards/ModeratorDashboard';
import UserDashboard from './dashboards/UserDashboard';

const Dashboard = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading || !user) {
    return <div className="d-flex justify-content-center py-5"><span className="spinner-border" /></div>;
  }

  switch (user.role) {
    case 'SUPER_ADMIN':
      return <SuperAdminDashboard />;
    case 'ADMIN':
      return <AdminDashboard />;
    case 'MODERATOR':
      return <ModeratorDashboard />;
    case 'USER':
    default:
      return <UserDashboard />;
  }
};

export default Dashboard;
