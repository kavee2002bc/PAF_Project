import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, Clock, Users, FileText, ArrowLeft, Send } from 'lucide-react';
import { getResourceById } from '../../services/resourceService';
import { createBooking } from '../../services/bookingService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './BookingForm.css';

const BookingForm = () => {
  const { resourceId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    bookingDate: '',
    startTime: '',
    endTime: '',
    purpose: '',
    expectedAttendees: '',
  });

  useEffect(() => {
    if (resourceId) {
      fetchResource();
    }
  }, [resourceId]);

  const fetchResource = async () => {
    const data = await getResourceById(resourceId);
    if (data) {
      setResource(data);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!resource) throw new Error('Please select a resource');
      
      const bookingData = {
        ...formData,
        resourceId: resource.resourceId,
        resourceName: resource.resourceName,
        userId: user.id,
      };

      await createBooking(bookingData);
      addNotification('Success', 'Booking request submitted successfully!', 'success');
      navigate('/bookings');
    } catch (error) {
      addNotification('Booking Failed', error.message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-form-page">
      <button className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="booking-form-container">
        <div className="booking-header">
          <h1>Request Booking</h1>
          {resource && (
            <div className="resource-preview">
              <span className="resource-type">{resource.type.replace('_', ' ')}</span>
              <h2>{resource.resourceName}</h2>
              <p>{resource.location}, Floor {resource.floor}</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-section">
            <div className="section-title">
              <Calendar size={20} />
              <h3>Date & Time</h3>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Date*</label>
                <input 
                  type="date" 
                  name="bookingDate" 
                  required 
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.bookingDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Start Time*</label>
                <input 
                  type="time" 
                  name="startTime" 
                  required 
                  value={formData.startTime}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>End Time*</label>
                <input 
                  type="time" 
                  name="endTime" 
                  required 
                  value={formData.endTime}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="section-title">
              <Users size={20} />
              <h3>Booking Details</h3>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Purpose*</label>
                <input 
                  type="text" 
                  name="purpose" 
                  required 
                  placeholder="e.g. Workshop, Lecture, Study Session"
                  value={formData.purpose}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Expected Attendees</label>
                <input 
                  type="number" 
                  name="expectedAttendees" 
                  placeholder="Optional"
                  value={formData.expectedAttendees}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={loading}>
              <Send size={18} /> {loading ? 'Submitting...' : 'Submit Request'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
