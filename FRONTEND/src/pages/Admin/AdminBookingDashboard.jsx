import React, { useState, useEffect } from 'react';
import { getBookings, updateBookingStatus } from '../../services/bookingService';
import { useNotifications } from '../../context/NotificationContext';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Filter,
  Eye
} from 'lucide-react';
import Button from '../../components/ui/Button';
import './AdminBookings.css';

const AdminBookingDashboard = () => {
  const { addNotification } = useNotifications();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [rejectionReason, setRejectionReason] = useState('');
  const [activeBooking, setActiveBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (error) {
      addNotification('Error', 'Failed to load bookings', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    if (status === 'REJECTED' && !rejectionReason) {
      addNotification('Reason Required', 'Please provide a reason for rejection', 'warning');
      return;
    }

    try {
      await updateBookingStatus(id, status, rejectionReason);
      addNotification('Success', `Booking ${status.toLowerCase()} successfully`, 'success');
      setRejectionReason('');
      setActiveBooking(null);
      fetchBookings();
    } catch (error) {
      addNotification('Error', `Failed to ${status.toLowerCase()} booking`, 'danger');
    }
  };

  const filteredBookings = bookings.filter(b => filter === 'ALL' || b.status === filter);

  return (
    <div className="admin-bookings">
      <div className="page-header">
        <h1>Booking Management</h1>
        <div className="header-stats">
          <div className="stat">
            <span className="stat-label">Pending</span>
            <span className="stat-value">{bookings.filter(b => b.status === 'PENDING').length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Approved</span>
            <span className="stat-value">{bookings.filter(b => b.status === 'APPROVED').length}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-controls">
        <div className="filter-tabs">
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(tab => (
            <button 
              key={tab}
              className={`tab ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Resource</th>
              <th>Date & Time</th>
              <th>Purpose</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map(booking => (
              <tr key={booking.bookingId}>
                <td className="font-mono">#{booking.bookingId}</td>
                <td>
                  <div className="resource-cell">
                    <span className="name">{booking.resourceName}</span>
                    <span className="user-id">User ID: {booking.userId}</span>
                  </div>
                </td>
                <td>
                  <div className="date-cell">
                    <span>{booking.bookingDate}</span>
                    <span className="time">{booking.startTime} - {booking.endTime}</span>
                  </div>
                </td>
                <td><span className="purpose-text">{booking.purpose}</span></td>
                <td>
                  <span className={`badge badge-${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    {booking.status === 'PENDING' && (
                      <>
                        <button 
                          className="action-btn approve" 
                          onClick={() => handleStatusUpdate(booking.bookingId, 'APPROVED')}
                          title="Approve"
                        >
                          <CheckCircle size={18} />
                        </button>
                        <button 
                          className="action-btn reject" 
                          onClick={() => setActiveBooking(booking)}
                          title="Reject"
                        >
                          <XCircle size={18} />
                        </button>
                      </>
                    )}
                    <button className="action-btn view" title="View Details"><Eye size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activeBooking && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Reject Booking #{activeBooking.bookingId}</h3>
            <p>Please provide a reason for rejecting this booking request.</p>
            <textarea 
              value={rejectionReason} 
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Reason for rejection..."
              rows="4"
            ></textarea>
            <div className="modal-actions">
              <Button variant="ghost" onClick={() => setActiveBooking(null)}>Cancel</Button>
              <Button variant="danger" onClick={() => handleStatusUpdate(activeBooking.bookingId, 'REJECTED')}>
                Confirm Rejection
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookingDashboard;
