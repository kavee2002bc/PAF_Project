import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  MessageSquare, 
  Clock, 
  AlertCircle,
  Eye
} from 'lucide-react';
import { getTickets, getMyTickets } from '../../services/ticketService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './TicketList.css';

const TicketList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchTickets();
  }, [user]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const data = user?.role === 'ADMIN' ? await getTickets() : await getMyTickets(user.id);
      setTickets(data);
    } catch (error) {
      addNotification('Error', 'Failed to load tickets', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'URGENT': return 'priority-urgent';
      case 'HIGH': return 'priority-high';
      case 'MEDIUM': return 'priority-medium';
      default: return 'priority-low';
    }
  };

  const filteredTickets = tickets.filter(t => filter === 'ALL' || t.status === filter);

  return (
    <div className="tickets-page">
      <div className="page-header">
        <div>
          <h1>Maintenance Tickets</h1>
          <p>{user?.role === 'ADMIN' ? 'Manage all campus incident reports.' : 'Track your reported issues.'}</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/tickets/new')}>
          <Plus size={18} /> New Ticket
        </Button>
      </div>

      <div className="ticket-controls">
        <div className="status-filters">
          {['ALL', 'OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map(status => (
            <button 
              key={status}
              className={`filter-btn ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading tickets...</div>
      ) : filteredTickets.length === 0 ? (
        <div className="empty-tickets">
          <AlertCircle size={48} />
          <h3>No tickets found</h3>
          <p>There are no tickets matching the current filter.</p>
        </div>
      ) : (
        <div className="tickets-grid">
          {filteredTickets.map(ticket => (
            <div key={ticket.ticketId} className="ticket-card" onClick={() => navigate(`/tickets/${ticket.ticketId}`)}>
              <div className="ticket-header">
                <span className={`priority-tag ${getPriorityClass(ticket.priority)}`}>
                  {ticket.priority}
                </span>
                <span className="ticket-id">#{ticket.ticketId}</span>
              </div>
              
              <div className="ticket-body">
                <span className="ticket-category">{ticket.category}</span>
                <h3>{ticket.resourceName}</h3>
                <p className="ticket-desc">{ticket.description}</p>
              </div>

              <div className="ticket-footer">
                <div className="status-group">
                  <div className={`status-dot ${ticket.status.toLowerCase()}`}></div>
                  <span className="status-text">{ticket.status.replace('_', ' ')}</span>
                </div>
                
                <div className="footer-meta">
                  <div className="meta-item">
                    <MessageSquare size={14} />
                    <span>{ticket.comments?.length || 0}</span>
                  </div>
                  <div className="meta-item">
                    <Clock size={14} />
                    <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TicketList;
