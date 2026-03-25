import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { Bell, User, LogOut, Menu } from 'lucide-react';
import NotificationPanel from './NotificationPanel';
import './Navbar.css';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-toggle" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="brand" onClick={() => window.location.href='/'} style={{cursor: 'pointer'}}>
          <span className="brand-nex">CampusNex</span>
          <span className="brand-hub">Hub</span>
        </div>
      </div>

      <div className="navbar-right">
        <div className="nav-icon-wrapper" onClick={() => setIsNotifOpen(!isNotifOpen)}>
          <Bell size={20} />
          {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
        </div>
        
        <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
        
        {user ? (
          <div className="user-profile">
            <img src={user.profilePicture} alt={user.name} className="avatar" />
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
            </div>
            <button className="logout-btn" onClick={logout} title="Logout">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button className="login-btn">Login</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
