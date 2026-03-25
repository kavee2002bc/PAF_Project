import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  CalendarCheck, 
  TicketIcon, 
  ArrowRight, 
  AlertCircle,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { label: 'Facilities', count: 12, icon: Building2, color: 'blue' },
    { label: 'Active Bookings', count: 4, icon: CalendarCheck, color: 'green' },
    { label: 'Open Tickets', count: 3, icon: TicketIcon, color: 'orange' },
  ];

  return (
    <div className="home-page page-content">
      <div className="welcome-banner">
        <div className="banner-text">
          <h1>Hello, {user?.name.split(' ')[0]}! 👋</h1>
          <p>Welcome to your central campus operations hub. What would you like to do today?</p>
          <div className="banner-actions">
            <Button variant="primary" onClick={() => navigate('/resources')}>
              View Catalogue
            </Button>
            <Button variant="secondary" onClick={() => navigate('/tickets/new')}>
              Report an Issue
            </Button>
          </div>
        </div>
        <div className="banner-stats">
          {stats.map((stat, i) => (
            <div key={i} className={`stat-card ${stat.color}`}>
              <stat.icon size={24} />
              <div className="stat-info">
                <span className="stat-count">{stat.count}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="quick-access-grid">
        <div className="qa-card" onClick={() => navigate('/resources')}>
          <div className="qa-icon blue">
            <Building2 size={24} />
          </div>
          <div className="qa-info">
            <h3>Facilities Catalogue</h3>
            <p>Browse and book lecture halls, labs, and equipment.</p>
          </div>
          <ArrowRight size={20} className="arrow" />
        </div>

        <div className="qa-card" onClick={() => navigate('/bookings')}>
          <div className="qa-icon green">
            <CalendarCheck size={24} />
          </div>
          <div className="qa-info">
            <h3>My Bookings</h3>
            <p>View your active reservations and history.</p>
          </div>
          <ArrowRight size={20} className="arrow" />
        </div>

        <div className="qa-card" onClick={() => navigate('/tickets')}>
          <div className="qa-icon orange">
            <TicketIcon size={24} />
          </div>
          <div className="qa-info">
            <h3>Maintenance & Incidents</h3>
            <p>Report issues and track resolution status.</p>
          </div>
          <ArrowRight size={20} className="arrow" />
        </div>

        {user?.role === 'ADMIN' && (
          <div className="qa-card" onClick={() => navigate('/admin')}>
            <div className="qa-icon purple">
              <BarChart3 size={24} />
            </div>
            <div className="qa-info">
              <h3>Admin Dashboard</h3>
              <p>Manage all campus operations and users.</p>
            </div>
            <ArrowRight size={20} className="arrow" />
          </div>
        )}
      </div>

      <div className="recent-activity">
        <h2>System Announcements</h2>
        <div className="announcement-card">
          <AlertCircle size={20} className="text-primary" />
          <div className="announcement-content">
            <h4>System Maintenance Notice</h4>
            <p>The Engineering Building labs will be under maintenance this weekend (March 28-29). All bookings for this period have been adjusted.</p>
            <span className="time">2 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
