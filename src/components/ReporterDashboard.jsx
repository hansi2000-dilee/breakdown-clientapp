import React from 'react';
import { useAuth } from '../AuthProvider';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import AddReport from './AddReport';
import ReportsList from './ReportsList';
import './ReporterDashboard.css';

export default function ReporterDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (!profile) return <div>Loading profile...</div>;
  if (profile.role !== 'reporter') return <div>Unauthorized: only reporters allowed.</div>;

  return (
    <div className="reporter-dashboard">
      <div className="dashboard-header">
        <h2>Reporter Dashboard</h2>
        <button className="btn logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="card">
          <AddReport />
        </div>

        <div className="reports-section">
          <h3>Your Reports</h3>
          <ReportsList />
        </div>
      </div>
    </div>
  );
}
