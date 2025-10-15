import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import ReporterDashboard from './components/ReporterDashboard';
import { useAuth } from './AuthProvider';
import { auth } from './firebase';
import { signOut } from 'firebase/auth';


function PrivateRoute({ children }) {
const { user, loading } = useAuth();
if (loading) return <div>Loading...</div>;
return user ? children : <Navigate to="/login" />;
}


export default function App() {
const { user, profile } = useAuth();


return (
<div className="app">



<main>
<Routes>
<Route path="/" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route path="/dashboard" element={<PrivateRoute><ReporterDashboard /></PrivateRoute>} />
</Routes>
</main>


<footer>
{user && profile && <div>Signed in as: {user.email} ({profile.role})</div>}
</footer>
</div>
);
}