import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';

// Layout Components
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';

// Page Components
import ResourceList from './pages/Resources/ResourceList';
import ResourceDetails from './pages/Resources/ResourceDetails';
import ResourceForm from './pages/Resources/ResourceForm';
import BookingList from './pages/Bookings/BookingList';
import BookingForm from './pages/Bookings/BookingForm';
import AdminBookingDashboard from './pages/Admin/AdminBookingDashboard';
import TicketList from './pages/Tickets/TicketList';
import TicketCreate from './pages/Tickets/TicketCreate';
import TicketDetails from './pages/Tickets/TicketDetails';
import Home from './pages/Home/Home';

import './App.css';

// Placeholder Pages for other modules
const Admin = () => <div className="page-content"><h1>Admin Dashboard</h1><p>Comprehensive campus overview.</p></div>;

const Login = () => {
  const { user, login } = useAuth();
  if (user) return <Navigate to="/" />;
  
  return (
    <div className="login-page">
      <div className="login-card">
        <h1>CampusNex Hub</h1>
        <p>Sign in to your account</p>
        <button className="google-login-btn secondary" onClick={() => login('ADMIN')}>
          Sign in with Google (Admin)
        </button>
        <button className="google-login-btn" onClick={() => login('USER')}>
          Sign in with Google (User)
        </button>
      </div>
    </div>
  );
};

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, loading } = useAuth();

  if (loading) return <div className="loading-state">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="layout-wrapper">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="main-container">
        <Sidebar isOpen={sidebarOpen} />
        <main className="content-area">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/resources" element={<Layout><ResourceList /></Layout>} />
            <Route path="/resources/:id" element={<Layout><ResourceDetails /></Layout>} />
            <Route path="/resources/new" element={<Layout><ResourceForm /></Layout>} />
            <Route path="/resources/:resourceId/book" element={<Layout><BookingForm /></Layout>} />
            <Route path="/bookings" element={<Layout><BookingList /></Layout>} />
            <Route path="/tickets" element={<Layout><TicketList /></Layout>} />
            <Route path="/tickets/new" element={<Layout><TicketCreate /></Layout>} />
            <Route path="/tickets/:id" element={<Layout><TicketDetails /></Layout>} />
            <Route path="/admin" element={<Layout><AdminBookingDashboard /></Layout>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
