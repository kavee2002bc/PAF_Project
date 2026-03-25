import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Clock, 
  AlertTriangle, 
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { getResourceById } from '../../services/resourceService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './ResourceDetails.css';

const ResourceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResource();
  }, [id]);

  const fetchResource = async () => {
    setLoading(true);
    try {
      const data = await getResourceById(id);
      if (data) {
        setResource(data);
      } else {
        addNotification('Error', 'Resource not found', 'danger');
        navigate('/resources');
      }
    } catch (error) {
      addNotification('Error', 'Failed to load resource details', 'danger');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-state">Loading resource details...</div>;
  if (!resource) return null;

  return (
    <div className="resource-details-page">
      <button className="back-link" onClick={() => navigate('/resources')}>
        <ArrowLeft size={18} /> Back to Catalogue
      </button>

      <div className="details-container">
        <div className="details-main">
          <div className="details-header">
            <div>
              <span className="resource-type">{resource.type.replace('_', ' ')}</span>
              <h1>{resource.resourceName}</h1>
              <span className="resource-code">{resource.resourceCode}</span>
            </div>
            <span className={`badge ${resource.status === 'ACTIVE' ? 'badge-success' : 'badge-danger'}`}>
              {resource.status.replace('_', ' ')}
            </span>
          </div>

          <div className="details-section">
            <h2>Description</h2>
            <p>{resource.description}</p>
          </div>

          <div className="details-grid">
            <div className="detail-item">
              <MapPin size={24} className="icon-blue" />
              <div>
                <label>Location</label>
                <span>{resource.location}, Floor {resource.floor}</span>
              </div>
            </div>
            {resource.capacity > 0 && (
              <div className="detail-item">
                <Users size={24} className="icon-green" />
                <div>
                  <label>Capacity</label>
                  <span>{resource.capacity} people</span>
                </div>
              </div>
            )}
            <div className="detail-item">
              <Clock size={24} className="icon-orange" />
              <div>
                <label>Availability</label>
                <span>{resource.availabilityStart} - {resource.availabilityEnd}</span>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h2>Rules & Guidelines</h2>
            <ul className="guidelines-list">
              <li>Bookings must be made at least 24 hours in advance.</li>
              <li>Maximum booking duration is 4 hours per session.</li>
              <li>Users are responsible for any damage to the facility/equipment.</li>
              <li>Please ensure the resource is left in a clean state.</li>
            </ul>
          </div>
        </div>

        <div className="details-sidebar">
          <div className="booking-card">
            <h3>Ready to Book?</h3>
            {resource.status === 'ACTIVE' ? (
              <>
                <p>Check availability and reserve this resource for your next session.</p>
                <Button variant="primary" className="w-full" onClick={() => navigate(`/resources/${resource.resourceId}/book`)}>
                  <Calendar size={18} /> Book Resource
                </Button>
                <div className="booking-info">
                  <CheckCircle2 size={14} className="text-success" />
                  <span>Instant confirmation for small groups</span>
                </div>
              </>
            ) : (
              <div className="unavailable-notice">
                <AlertTriangle size={24} />
                <p>This resource is currently out of service for maintenance.</p>
              </div>
            )}
          </div>
          
          {user?.role === 'ADMIN' && (
            <div className="admin-quick-actions">
              <h3>Admin Actions</h3>
              <Button variant="secondary" className="w-full">Edit Details</Button>
              <Button variant="ghost" className="w-full text-danger">Mark Out of Service</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourceDetails;
