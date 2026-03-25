import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, AlertCircle, CheckCircle, XCircle, Clock4 } from 'lucide-react';
import { getMyBookings, updateBookingStatus } from '../../services/bookingService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './Bookings.css';

const BookingList = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getMyBookings(user.id);
      setBookings(data);
    } catch (error) {
      addNotification('Error', 'Failed to load bookings', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await updateBookingStatus(id, 'CANCELLED');
        addNotification('Success', 'Booking cancelled successfully', 'success');
        fetchBookings();
      } catch (error) {
        addNotification('Error', 'Failed to cancel booking', 'danger');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'APPROVED': return <CheckCircle size={16} className="text-success" />;
      case 'REJECTED': return <XCircle size={16} className="text-danger" />;
      case 'CANCELLED': return <AlertCircle size={16} className="text-secondary" />;
      default: return <Clock4 size={16} className="text-warning" />;
    }
  };

  return (
    <div className="bookings-page">
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>Manage your facility and asset reservations.</p>
      </div>

      {loading ? (
        <div className="loading-state">Loading your bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="empty-state">
          <Calendar size={48} />
          <h3>No bookings found</h3>
          <p>You haven't made any bookings yet.</p>
          <Button variant="primary" onClick={() => window.location.href = '/resources'}>Browse Resources</Button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map(booking => (
            <div key={booking.bookingId} className="booking-item card">
              <div className="booking-status">
                <span className={`status-pill ${booking.status.toLowerCase()}`}>
                  {getStatusIcon(booking.status)}
                  {booking.status}
                </span>
                <span className="booking-id">#{booking.bookingId}</span>
              </div>

              <div className="booking-main">
                <div className="booking-info">
                  <h3>{booking.resourceName}</h3>
                  <div className="booking-meta">
                    <div className="meta-item">
                      <Calendar size={14} />
                      <span>{new Date(booking.bookingDate).toLocaleDateString()}</span>
                    </div>
                    <div className="meta-item">
                      <Clock size={14} />
                      <span>{booking.startTime} - {booking.endTime}</span>
                    </div>
                  </div>
                </div>

                <div className="booking-details">
                  <div className="detail-item">
                    <label>Purpose</label>
                    <p>{booking.purpose}</p>
                  </div>
                  {booking.expectedAttendees > 0 && (
                    <div className="detail-item">
                      <label>Attendees</label>
                      <p>{booking.expectedAttendees}</p>
                    </div>
                  )}
                  {booking.rejectionReason && (
                    <div className="detail-item rejection">
                      <label>Reason for Rejection</label>
                      <p>{booking.rejectionReason}</p>
                    </div>
                  )}
                </div>

                <div className="booking-actions">
                  {(booking.status === 'PENDING' || booking.status === 'APPROVED') && (
                    <Button variant="danger" size="sm" onClick={() => handleCancel(booking.bookingId)}>
                      Cancel Booking
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingList;
